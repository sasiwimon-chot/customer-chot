import { AnalysisForm } from '@/components/analysis-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
            วิเคราะห์ความต้องการลูกค้า
          </h1>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            ป้อนข้อความ, อัปโหลดรูปภาพ, หรือถ่ายภาพความต้องการของลูกค้าเพื่อรับการวิเคราะห์และแนวทางแก้ไข
          </p>
        </header>
        <AnalysisForm />
      </div>
    </main>
  );
}
