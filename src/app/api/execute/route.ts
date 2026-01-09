import { NextRequest, NextResponse } from 'next/server'
import { Sandbox } from '@fermion-app/sandbox'

export async function GET() {
  return NextResponse.json({ ok: true, message: 'Execute API endpoint is alive' })
}

export async function POST(request: NextRequest) {
  const FERMION_API_KEY = process.env.FERMION_API_KEY
  let sandbox: Sandbox | null = null

  try {
    const { code, language } = await request.json()

    if (!code || !language) {
      return NextResponse.json(
        { error: 'Code and language are required' },
        { status: 400 }
      )
    }

    if (!FERMION_API_KEY) {
      return NextResponse.json(
        {
          error: 'Fermion API key not configured',
          message: 'Please set FERMION_API_KEY environment variable. Get your API key from Fermion Dashboard -> School Setting -> API Access'
        },
        { status: 500 }
      )
    }

    const startTime = Date.now()

    // Initialize the sandbox
    sandbox = new Sandbox({
      apiKey: FERMION_API_KEY
    })

    // Create a new container
    const snippetId = await sandbox.create({
      shouldBackupFilesystem: false // Files won't persist after disconnect
    })

    // Determine file path and execution command based on language
    let filePath: string
    let cmd: string
    let args: string[]

    switch (language) {
      case 'javascript':
        filePath = '/home/damner/code.js'
        cmd = 'node'
        args = ['~/code.js']
        break
      case 'python':
        filePath = '/home/damner/code.py'
        cmd = 'python3'
        args = ['~/code.py']
        break
      case 'java':
        filePath = '/home/damner/Main.java'
        cmd = 'javac'
        args = ['~/Main.java']
        // Write file first, then compile
        await sandbox.writeFile({ path: filePath, content: code })
        const compileResult = await sandbox.runCommand({ cmd, args })
        if (compileResult.exitCode !== 0) {
          return NextResponse.json({
            success: false,
            output: compileResult.stderr || compileResult.stdout,
            executionTime: Date.now() - startTime,
            status: 'failed'
          })
        }
        cmd = 'java'
        args = ['-cp', '/home/damner', 'Main']
        break
      case 'cpp':
        filePath = '/home/damner/code.cpp'
        cmd = 'g++'
        args = ['-o', '/home/damner/code', '~/code.cpp']
        // Write file first, then compile
        await sandbox.writeFile({ path: filePath, content: code })
        const cppCompileResult = await sandbox.runCommand({ cmd, args })
        if (cppCompileResult.exitCode !== 0) {
          return NextResponse.json({
            success: false,
            output: cppCompileResult.stderr || cppCompileResult.stdout,
            executionTime: Date.now() - startTime,
            status: 'failed'
          })
        }
        cmd = '/home/damner/code'
        args = []
        break
      case 'go':
        filePath = '/home/damner/main.go'
        cmd = 'go'
        args = ['run', '~/main.go']
        break
      case 'rust':
        filePath = '/home/damner/main.rs'
        cmd = 'rustc'
        args = ['-o', '/home/damner/main', '~/main.rs']
        // Write file first, then compile
        await sandbox.writeFile({ path: filePath, content: code })
        const rustCompileResult = await sandbox.runCommand({ cmd, args })
        if (rustCompileResult.exitCode !== 0) {
          return NextResponse.json({
            success: false,
            output: rustCompileResult.stderr || rustCompileResult.stdout,
            executionTime: Date.now() - startTime,
            status: 'failed'
          })
        }
        cmd = '/home/damner/main'
        args = []
        break
      default:
        return NextResponse.json(
          { error: `Unsupported language: ${language}` },
          { status: 400 }
        )
    }

    // Write the code file (if not already written for compiled languages)
    if (!['java', 'cpp', 'rust'].includes(language)) {
      await sandbox.writeFile({ path: filePath, content: code })
    }

    // Execute the code
    const result = await sandbox.runCommand({ cmd, args })

    const executionTime = Date.now() - startTime

    // Combine stdout and stderr for output
    const output = result.stdout + (result.stderr ? `\n${result.stderr}` : '')

    return NextResponse.json({
      success: result.exitCode === 0,
      output: output || '(No output)',
      executionTime,
      status: result.exitCode === 0 ? 'completed' : 'failed',
      exitCode: result.exitCode,
      snippetId
    })

  } catch (error: any) {
    console.error('Execution error:', error)

    return NextResponse.json(
      {
        error: 'Execution failed',
        message: error.message || 'Unknown error occurred',
        details: error.toString()
      },
      { status: 500 }
    )
  } finally {
    // Always clean up the sandbox
    if (sandbox) {
      try {
        await sandbox.disconnect()
      } catch (cleanupError) {
        console.error('Error during sandbox cleanup:', cleanupError)
      }
    }
  }
}