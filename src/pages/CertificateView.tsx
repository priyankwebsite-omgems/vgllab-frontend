import React, { useState, useEffect } from 'react';
import { ArrowLeft, Download, ShoppingCart, Award, X } from 'lucide-react';
import axios from 'axios';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PaymentModal } from '../components/PaymentModal';
import CertificateDownload from '../components/CertificateDownload';

interface CertificateViewProps {
  certificateNumber: string;
  onBack: () => void;
}

const API_BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:8000";

export const CertificateView: React.FC<CertificateViewProps> = ({ certificateNumber, onBack }) => {
  const [certificate, setCertificate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios.get(`${API_BASE_URL}/api/certificates`)
      .then(res => {
        // If API returns an array, find the correct certificate
        const found = Array.isArray(res.data)
          ? res.data.find((cert: any) => cert.certificate_number === certificateNumber)
          : res.data;
        setCertificate(found || null);
      })
      .catch(() => setCertificate(null))
      .finally(() => setLoading(false));
  }, [certificateNumber]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-200">
        <Card className="p-12 rounded-3xl border-4 border-amber-300 shadow-2xl">
          <p className="text-2xl text-amber-700 font-bold mb-4">Wait While We Fetch Your certificate...</p>
        </Card>
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-200 flex items-center justify-center p-4">
        <Card className="p-12 rounded-3xl border-4 border-amber-300 shadow-2xl">
          <p className="text-2xl text-amber-700 font-bold mb-4">Certificate not found</p>
          <Button onClick={onBack} className="mt-4 px-8 py-4 text-lg font-semibold bg-gradient-to-r from-amber-400 to-yellow-500 text-black border-2 border-amber-300 rounded-xl shadow-lg">
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const handleDownloadPDF = () => {
    // Open the download modal with certificate preview
    setShowDownloadModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-100 to-amber-200 font-serif">
      <nav className="sticky top-0 z-20 bg-gradient-to-r from-black to-gray-900 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center">
          <button
            onClick={onBack}
            className="flex items-center space-x-3 text-amber-400 hover:text-amber-500 transition-colors text-xl font-semibold"
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Search</span>
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="overflow-hidden rounded-3xl border-amber-300 shadow-2xl">
          <div className="bg-gradient-to-r from-amber-400 to-yellow-500 px-12 py-10 text-center rounded-t-3xl border-b-4 border-amber-300">
            {/* <div className="flex justify-center mb-6">
              <Shield className="w-20 h-20 text-black" />
            </div> */}
            <h1 className="text-5xl font-extrabold text-black mb-4 tracking-wide drop-shadow-xl">Certificate of Authenticity</h1>
            <p className="text-2xl text-gray-900 font-semibold">{certificate.certificate_number}</p>
          </div>

          <div className="p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {certificate.image && (
                <div>
                  <img
                    src={`${API_BASE_URL}/${certificate.image}`}
                    alt={certificate.title}
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl border-4 border-amber-200"
                  />
                </div>
              )}

              <div className={certificate.image ? '' : 'md:col-span-2'}>
                <h2 className="text-4xl font-bold text-amber-600 mb-8 tracking-wide">{certificate.title}</h2>

                <div className="space-y-6">
                  <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl border-2 border-amber-300 shadow-lg">
                    <Award className="w-8 h-8 text-amber-500" />
                    <div>
                      <p className="text-lg text-gray-600">Certifier</p>
                      <p className="font-semibold text-gray-900 text-xl">{certificate.certifier_name}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white border-2 border-amber-200 rounded-xl shadow">
                      <p className="text-lg text-gray-600">Store</p>
                      <p className="font-semibold text-gray-900 text-xl">{certificate.store_name}</p>
                    </div>
                    <div className="p-6 bg-white border-2 border-amber-200 rounded-xl shadow">
                      <p className="text-lg text-gray-600">Date</p>
                      <p className="font-semibold text-gray-900 text-xl">{new Date(certificate.date).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white border-2 border-amber-200 rounded-xl shadow">
                      <p className="text-lg text-gray-600">Item</p>
                      <p className="font-semibold text-gray-900 text-xl">{certificate.item}</p>
                    </div>
                    <div className="p-6 bg-white border-2 border-amber-200 rounded-xl shadow">
                      <p className="text-lg text-gray-600">Weight</p>
                      <p className="font-semibold text-gray-900 text-xl">{certificate.weight}</p>
                    </div>
                  </div>

                  {certificate.gem_stone && (
                    <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl shadow-lg">
                      <p className="text-lg text-gray-600 mb-4">Gemstone Details</p>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-md text-gray-500">Stone</p>
                          <p className="font-semibold text-gray-900 text-lg">{certificate.gem_stone}</p>
                        </div>
                        {certificate.carat_weight && (
                          <div>
                            <p className="text-md text-gray-500">Carat</p>
                            <p className="font-semibold text-gray-900 text-lg">{certificate.carat_weight} ct</p>
                          </div>
                        )}
                        {certificate.color && (
                          <div>
                            <p className="text-md text-gray-500">Color</p>
                            <p className="font-semibold text-gray-900 text-lg">{certificate.color}</p>
                          </div>
                        )}
                        {certificate.clarity && (
                          <div>
                            <p className="text-md text-gray-500">Clarity</p>
                            <p className="font-semibold text-gray-900 text-lg">{certificate.clarity}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white border-2 border-amber-200 rounded-xl shadow">
                      <p className="text-lg text-gray-600">Metal Purity</p>
                      <p className="font-semibold text-gray-900 text-xl">{certificate.metal_purity}</p>
                    </div>
                    <div className="p-6 bg-gradient-to-br from-green-100 to-emerald-100 border-2 border-green-300 rounded-xl shadow-lg">
                      <p className="text-lg text-gray-600">Certified Value</p>
                      <p className="text-3xl font-bold text-green-600">
                        ${Number(certificate.value || 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-6">
              <Button onClick={handleDownloadPDF} className="flex-1 flex items-center justify-center space-x-3 px-8 py-4 text-lg font-bold bg-gradient-to-r from-amber-400 to-yellow-500 text-black border-2 border-amber-300 rounded-xl shadow-lg">
                <Download className="w-6 h-6" />
                <span>Download PDF Certificate</span>
              </Button>
              <Button
                onClick={() => setShowPaymentModal(true)}
                variant="secondary"
                className="flex-1 flex items-center justify-center space-x-3 px-8 py-4 text-lg font-bold border-2 border-amber-300 rounded-xl shadow-lg"
              >
                <ShoppingCart className="w-6 h-6" />
                <span>Buy Physical Copy of Certificate</span>
              </Button>
            </div>

            <div className="mt-8 p-8 bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-300 rounded-2xl shadow-lg">
              <p className="text-lg text-gray-700 text-center font-light">
                This certificate confirms the authenticity and quality of the jewelry item described above.
                <br />
                Certificate issued on {new Date(certificate.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        certificate={certificate}
      />

      {/* Download Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-y-auto relative">
            <div className="sticky top-0 bg-gradient-to-r from-amber-400 to-yellow-500 p-6 rounded-t-3xl border-b-4 border-amber-300 flex justify-between items-center z-10">
              <h2 className="text-3xl font-bold text-black">Download Certificate</h2>
              <button
                onClick={() => setShowDownloadModal(false)}
                className="text-black hover:text-gray-700 transition-colors p-2 rounded-full hover:bg-black hover:bg-opacity-10"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="p-6">
              <CertificateDownload
                certificate={{
                  id: certificate.id,
                  certificate_number: certificate.certificate_number,
                  store: certificate.store,
                  date: certificate.date,
                  item: certificate.item,
                  length: certificate.length,
                  weight: certificate.weight,
                  gem_stone: certificate.gem_stone,
                  carat_weight: certificate.carat_weight,
                  color: certificate.color,
                  clarity: certificate.clarity,
                  metal_purity: certificate.metal_purity,
                  value: certificate.value,
                  certifier_name: certificate.certifier_name,
                  image_url: `${API_BASE_URL}/${certificate.image}`,
                  // image_url: certificate.image ? `${API_BASE_URL}/${certificate.image}` : undefined,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};