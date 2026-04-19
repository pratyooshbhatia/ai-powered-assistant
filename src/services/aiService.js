import axios from 'axios';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export const generateStudyContent = async (type, topicName, apiKey = null) => {
  if (!apiKey) {
    // Mock response for testing if no API key is provided
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData = {
          summary: `This is a comprehensive AI-generated summary for ${topicName}. It covers the key concepts, historical context, and practical applications.`,
          questions: [
            `What are the core principles of ${topicName}?`,
            `How does ${topicName} relate to modern technology?`,
            `Can you explain the main challenges in ${topicName}?`
          ],
          flashcards: [
            { front: `${topicName} Definition`, back: `The fundamental study of ${topicName}.` },
            { front: `Key Benefit of ${topicName}`, back: `Increased efficiency and understanding.` }
          ]
        };
        resolve(mockData[type]);
      }, 1500);
    });
  }

  const prompts = {
    summary: `Generate a clear and concise summary for the study topic: ${topicName}.`,
    questions: `Generate 5 practice questions for the study topic: ${topicName}.`,
    flashcards: `Generate 5 flashcards (front and back) for the study topic: ${topicName}. Format as JSON array of objects with 'front' and 'back' keys.`
  };

  try {
    const response = await axios.post(
      OPENAI_API_URL,
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompts[type] }],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Service Error:', error);
    throw new Error('Failed to generate AI content. Please check your API key.');
  }
};
