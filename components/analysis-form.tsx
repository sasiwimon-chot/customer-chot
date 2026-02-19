'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ImageInput } from './image-input';
import Markdown from 'react-markdown';
import { analyzeRequirements } from '@/lib/gemini-service';

const analysisSchema = z.object({
  text: z.string().optional(),
  image: z.instanceof(File).optional(),
}).refine(data => !!data.text || !!data.image, {
  message: 'กรุณาป้อนข้อความหรืออัปโหลดรูปภาพอย่างน้อยหนึ่งอย่าง',
  path: ['text'], 
});

type AnalysisFormValues = z.infer<typeof analysisSchema>;

export function AnalysisForm() {
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { 
    register, 
    handleSubmit, 
    setValue, 
    formState: { errors } 
  } = useForm<AnalysisFormValues>({
    resolver: zodResolver(analysisSchema),
  });

  const onSubmit = async (data: AnalysisFormValues) => {
    setIsLoading(true);
    setResult('');
    try {
      const analysisResult = await analyzeRequirements(data.text, data.image);
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'เกิดข้อผิดพลาดที่ไม่คาดคิด';
      setResult(`**เกิดข้อผิดพลาด:** ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-8">
          <div>
            <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
              1. ป้อนข้อความ (ถ้ามี)
            </label>
            <textarea
              id="text-input"
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
              placeholder="อธิบายความต้องการของลูกค้า, ปัญหาที่พบ, หรือรายละเอียดอื่นๆ..."
              {...register('text')}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              2. เพิ่มรูปภาพ (ถ้ามี)
            </label>
            <ImageInput onImageChange={(file) => setValue('image', file || undefined)} />
          </div>

          {errors.text && (
            <p className="text-sm text-red-600 text-center animate-in shake-sm duration-300">{errors.text.message}</p>
          )}

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 ease-in-out"
            >
              {isLoading ? 'กำลังวิเคราะห์...' : 'เริ่มวิเคราะห์'}
            </button>
          </div>
        </div>
      </form>

      {result && (
        <div className="mt-8 pt-6 border-t border-gray-200 animate-in fade-in duration-500">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">ผลการวิเคราะห์</h2>
          <div className="prose prose-indigo max-w-none text-gray-700">
            <Markdown>{result}</Markdown>
          </div>
        </div>
      )}
    </div>
  );
}
