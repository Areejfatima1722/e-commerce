import { NextResponse } from "next/server"
import { writeFile } from "fs/promises"
import path from "path"

export async function POST(req: Request) {
  try {
    const data = await req.formData()

    const file = data.get("file") as File

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const fileName = Date.now() + "-" + file.name

    const uploadPath = path.join(
      process.cwd(),
      "public/uploads",
      fileName
    )

    await writeFile(uploadPath, buffer)

    return NextResponse.json({
      success: true,
      path: "/uploads/" + fileName
    })

  } catch (error) {

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    )

  }
}