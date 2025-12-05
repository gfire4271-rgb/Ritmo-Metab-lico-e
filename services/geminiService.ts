import { GoogleGenAI } from "@google/genai";
import { QuizAnswer } from '../types';

export const generatePersonalizedAnalysis = async (answers: QuizAnswer[]): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found, returning generic fallback.");
      return "Com base nas suas respostas, identificamos que seu metabolismo está lento devido a picos irregulares de insulina. Nosso método foi desenhado exatamente para corrigir esse ciclo e acelerar a queima de gordura.";
    }

    const ai = new GoogleGenAI({ apiKey });

    // Format answers for the prompt
    const answersText = answers.map(a => `- ${a.answerText}`).join('\n');

    const prompt = `
      Atue como um especialista sênior em nutrição e endocrinologia.
      Analise as seguintes respostas de um usuário em um quiz de emagrecimento:
      ${answersText}

      Escreva um parágrafo CURTO (máximo 80 palavras) e PERSUASIVO falando diretamente com o usuário ("Você").
      O objetivo é criar uma conexão emocional e urgência.
      1. Valide a dor dele (ex: dificuldade com doces, falta de tempo).
      2. Explique cientificamente (mas simples) por que ele falhou antes (ex: cortisol, metabolismo lento).
      3. Termine dizendo que o perfil dele é ideal para o "Método Vitalize".
      
      Não use termos médicos complexos. Seja empático mas firme.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Análise concluída. Seu perfil indica alto potencial de resultados nas primeiras 4 semanas.";
  } catch (error) {
    console.error("Error generating analysis:", error);
    return "Com base nas suas respostas, identificamos que seu metabolismo pode estar bloqueado por hábitos simples. Nosso método desbloqueia a queima de gordura natural do seu corpo.";
  }
};