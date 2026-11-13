import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const PDF_URL = "/annual-audit-compliance-report.pdf";

export const metadata = {
  title: "Annual Audit Compliance",
};

export default function AnnualAuditCompliance() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 font-sans">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="container mx-auto py-10 px-4 max-w-5xl">
        {/* Header */}
        <div className="relative mb-10 text-center">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2 pt-8">Annual Audit Compliance</h1>
          <div className="w-32 h-1 bg-yellow-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Annual Audit Compliance Report for Research Analyst Services
          </p>
        </div>

        {/* PDF Viewer */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 border-2 border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Audit Report</h2>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-medium"
            >
              Open / Download PDF
            </a>
          </div>

          <div className="border-4 border-yellow-300 rounded-lg p-1 shadow-inner bg-gray-50">
            <iframe
              src={`${PDF_URL}#view=FitH`}
              className="w-full h-[75vh] min-h-[500px] rounded-md"
              title="Annual Audit Compliance Report"
            />
          </div>

          <p className="mt-4 text-center text-gray-600 text-sm">
            If the document does not display,{" "}
            <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              click here to view it
            </a>
            .
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
