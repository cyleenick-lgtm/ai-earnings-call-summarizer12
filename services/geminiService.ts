// 이 파일은 더 이상 @google/genai를 직접 사용하지 않습니다.
// 대신 우리 자신의 백엔드 API 엔드포인트(/api/summarize)를 호출합니다.

export const summarizeTranscript = async (transcript: string): Promise<string> => {
  try {
    // Vercel에 배포된 서버리스 함수(/api/summarize)에 POST 요청을 보냅니다.
    const response = await fetch('/api/summarize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // transcript 내용을 JSON 본문에 담아 보냅니다.
      body: JSON.stringify({ transcript }),
    });

    // 서버가 에러 응답(4xx, 5xx)을 보낸 경우
    if (!response.ok) {
      const errorData = await response.json();
      // 서버에서 보낸 에러 메시지를 사용하거나, 기본 메시지를 표시합니다.
      throw new Error(errorData.error || `Server responded with status: ${response.status}`);
    }

    // 성공적으로 응답을 받으면, JSON 데이터를 파싱합니다.
    const data = await response.json();

    // 서버 응답에 summary 필드가 없는 경우 에러 처리
    if (!data.summary) {
        throw new Error("Received an invalid response from the server.");
    }

    // summary 텍스트를 반환합니다.
    return data.summary;

  } catch (error) {
    console.error("Error calling backend API:", error);
    // UI에 표시될 수 있도록 에러를 다시 던집니다.
    throw new Error("Failed to generate summary from the server. Please check the console for details.");
  }
};
