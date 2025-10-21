import { NextRequest, NextResponse } from "next/server";

const ASSEMBLYAI_API_KEY = process.env.ASSEMBLYAI_API_KEY;
const ASSEMBLYAI_UPLOAD_URL = "https://api.assemblyai.com/v2/upload";
const ASSEMBLYAI_TRANSCRIPT_URL = "https://api.assemblyai.com/v2/transcript";

export async function POST(request: NextRequest) {
  try {
    // Check if API key is configured
    if (!ASSEMBLYAI_API_KEY) {
      return NextResponse.json(
        { error: "AssemblyAI API key not configured" },
        { status: 500 }
      );
    }

    // Get the audio file from the request
    const formData = await request.formData();
    const audioFile = formData.get("audio") as File;

    if (!audioFile) {
      return NextResponse.json(
        { error: "No audio file provided" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Step 1: Upload the audio file to AssemblyAI
    console.log("Uploading audio to AssemblyAI...");
    const uploadResponse = await fetch(ASSEMBLYAI_UPLOAD_URL, {
      method: "POST",
      headers: {
        authorization: ASSEMBLYAI_API_KEY,
        "content-type": "application/octet-stream",
      },
      body: buffer,
    });

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      console.error("Upload error:", errorText);
      return NextResponse.json(
        { error: "Failed to upload audio file" },
        { status: uploadResponse.status }
      );
    }

    const uploadData = await uploadResponse.json();
    const audioUrl = uploadData.upload_url;

    console.log("Audio uploaded successfully:", audioUrl);

    // Step 2: Request transcription
    const transcriptResponse = await fetch(ASSEMBLYAI_TRANSCRIPT_URL, {
      method: "POST",
      headers: {
        authorization: ASSEMBLYAI_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        audio_url: audioUrl,
        language_code: "en", // You can make this configurable
      }),
    });

    if (!transcriptResponse.ok) {
      const errorText = await transcriptResponse.text();
      console.error("Transcription request error:", errorText);
      return NextResponse.json(
        { error: "Failed to request transcription" },
        { status: transcriptResponse.status }
      );
    }

    const transcriptData = await transcriptResponse.json();
    const transcriptId = transcriptData.id;

    console.log("Transcription requested:", transcriptId);

    // Step 3: Poll for transcription result
    let transcript = null;
    let attempts = 0;
    const maxAttempts = 60; // 60 attempts with 1 second delay = 1 minute max

    while (attempts < maxAttempts) {
      const pollingResponse = await fetch(
        `${ASSEMBLYAI_TRANSCRIPT_URL}/${transcriptId}`,
        {
          headers: {
            authorization: ASSEMBLYAI_API_KEY,
          },
        }
      );

      if (!pollingResponse.ok) {
        const errorText = await pollingResponse.text();
        console.error("Polling error:", errorText);
        return NextResponse.json(
          { error: "Failed to retrieve transcription status" },
          { status: pollingResponse.status }
        );
      }

      transcript = await pollingResponse.json();

      if (transcript.status === "completed") {
        console.log("Transcription completed successfully");
        return NextResponse.json({
          text: transcript.text,
          id: transcript.id,
          confidence: transcript.confidence,
          audio_duration: transcript.audio_duration,
        });
      } else if (transcript.status === "error") {
        console.error("Transcription error:", transcript.error);
        return NextResponse.json(
          { error: transcript.error || "Transcription failed" },
          { status: 500 }
        );
      }

      // Wait 1 second before polling again
      await new Promise((resolve) => setTimeout(resolve, 1000));
      attempts++;
    }

    // Timeout
    return NextResponse.json(
      { error: "Transcription timed out. Please try again." },
      { status: 408 }
    );
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}
