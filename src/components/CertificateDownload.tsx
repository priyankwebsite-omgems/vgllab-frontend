// src/components/CertificateDownload.tsx
import React, { useRef } from 'react';
import Swal from 'sweetalert2';
// import html2canvas from 'html2canvas';
// import { jsPDF } from 'jspdf';
import './Certificate.css'; // CSS import karein
import { Button } from './Button'; // Aapka Button component
import { Download } from 'lucide-react';

// Define the type for the certificate object
interface CertificateProps {
    id?: number; // Add ID for backend API calls
    certificate_number: string;
    certifier_name: string;
    store: string;
    date: string;
    item: string;
    length: string;
    weight: string;
    gem_stone: string;
    carat_weight: string;
    color: string;
    clarity: string;
    metal_purity: string;
    value: number;
    image_url?: string;
}

interface Props {
    certificate: CertificateProps;
}

const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

const CertificateDownload: React.FC<Props> = ({ certificate }) => {
    const certificate1Ref = useRef<HTMLDivElement>(null);
    const certificate2Ref = useRef<HTMLDivElement>(null);

    // Determine the background image for the portrait certificate
    const backgroundPath2 = certificate.store === '2'
        ? `${API_BASE_URL}/images/minimal_carbon_gemoloist.png`
        : `${API_BASE_URL}/images/om_gems_gemologist.png`;

    // Formatting functions
    const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    // const formatDateShort = (dateString: string) => new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });

    /**
     * Download certificates from backend (server-side generation)
     * This avoids CORS issues and provides better quality PDFs
     */
    // const handleDownloadFromBackend = async () => {
    //     const result = await Swal.fire({
    //         title: 'Download Certificate',
    //         text: 'Choose your preferred format',
    //         icon: 'question',
    //         showCancelButton: true,
    //         confirmButtonText: 'Download as PDF',
    //         cancelButtonText: 'Cancel',
    //         reverseButtons: true,
    //     });

    //     if (result.dismiss === Swal.DismissReason.backdrop) {
    //         return; // User clicked outside
    //     }

    //     const downloadAs = result.isConfirmed ? 'pdf' : 'cancel';

    //     Swal.fire({
    //         title: 'Preparing download...',
    //         text: 'Please wait while we generate your certificates.',
    //         allowOutsideClick: false,
    //         didOpen: () => {
    //             Swal.showLoading();
    //         }
    //     });

    //     try {
    //         if (downloadAs === 'pdf') {
    //             // Download PDFs from backend
    //             // Template 1 (Landscape)
    //             const url1 = `${API_BASE_URL}/api/certificates/${certificate.id}/download/template1`;
    //             await downloadFile(url1);

    //             // Template 2 (Portrait)
    //             const url2 = `${API_BASE_URL}/api/certificates/${certificate.id}/download/template2`;
    //             await downloadFile(url2);

    //             Swal.fire('Success!', 'Both PDF certificates have been downloaded.', 'success');
    //         } else {
    //             // Fallback to client-side image generation for PNG format
    //             await handleClientSideDownload('image');
    //             Swal.fire('Success!', 'Both image certificates have been downloaded.', 'success');
    //         }
    //     } catch (error) {
    //         console.error('Download error:', error);
    //         Swal.fire('Error', 'Failed to download certificates. Please try again.', 'error');
    //     }
    // };


    const handleDownloadFromBackend = async () => {
        const result = await Swal.fire({
            title: 'Download Certificate',
            text: 'Choose your preferred format',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Download as PDF',
            cancelButtonText: 'Cancel',
            reverseButtons: true,
        });

        // If user clicks Cancel or closes the dialog, stop here
        if (!result.isConfirmed) {
            return;
        }

        // Show loading popup
        Swal.fire({
            title: 'Preparing download...',
            text: 'Please wait while we get your certificates.',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        try {
            // Download PDFs from backend
            const url1 = `${API_BASE_URL}/api/certificates/${certificate.id}/download/template1`;
            await downloadFile(url1);

            const url2 = `${API_BASE_URL}/api/certificates/${certificate.id}/download/template2`;
            await downloadFile(url2);

            Swal.fire('Success!', 'Both PDF certificates have been downloaded.', 'success');
        } catch (error) {
            console.error('Download error:', error);
            Swal.fire('Error', 'Failed to download certificates. Please try again.', 'error');
        }
    };

    /**
     * Helper function to download a file from URL
     */
    // const downloadFile = async (url: string) => {
    //     const response = await fetch(url);
    //     const blob = await response.blob();
    //     const blobUrl = window.URL.createObjectURL(blob);
    //     const a = document.createElement('a');
    //     a.href = blobUrl;
    //     a.download = ''; // Backend will set the filename
    //     document.body.appendChild(a);
    //     a.click();
    //     document.body.removeChild(a);
    //     window.URL.revokeObjectURL(blobUrl);
    //     await new Promise(r => setTimeout(r, 500)); // Delay between downloads
    // };

    const downloadFile = async (url: string) => {
        const response = await fetch(url);

        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        let filename = 'certificate-' + certificate.certificate_number + '.pdf';
        const disposition = response.headers.get('Content-Disposition');
        if (disposition && disposition.includes('filename=')) {
            filename = disposition
                .split('filename=')[1]
                .split(';')[0]
                .replace(/["']/g, '')
                .trim();
        }

        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename; // ✅ Correct name now applied
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.URL.revokeObjectURL(blobUrl);
        await new Promise((r) => setTimeout(r, 500)); // delay between downloads
    };

    /**
     * Client-side download fallback (for images)
     */
    // const handleClientSideDownload = async (format: 'pdf' | 'image') => {
    //     const itemsToDownload = [
    //         { el: certificate1Ref.current, name: `${certificate.certificate_number}-Landscape` },
    //         { el: certificate2Ref.current, name: `${certificate.certificate_number}-Portrait` },
    //     ];

    //     // Ensure all background images are loaded before capture
    //     const preloadImages = async (el: HTMLElement) => {
    //         const style = window.getComputedStyle(el);
    //         const bg = style.backgroundImage.match(/url\(["']?([^"']*)["']?\)/);
    //         if (bg && bg[1]) {
    //             const img = new Image();
    //             img.crossOrigin = 'anonymous';
    //             img.src = bg[1];
    //             await new Promise(resolve => img.onload = resolve);
    //         }
    //     };

    //     for (const item of itemsToDownload) {
    //         if (!item.el) continue;
    //         await preloadImages(item.el);
    //         const canvas = await html2canvas(item.el, {
    //             scale: 3,
    //             useCORS: true,
    //             allowTaint: true,
    //             logging: false,
    //             backgroundColor: null,
    //         });

    //         const imgData = canvas.toDataURL('image/png');
    //         const width = item.el.offsetWidth;
    //         const height = item.el.offsetHeight;
    //         const orientation = width > height ? 'l' : 'p';

    //         if (format === 'pdf') {
    //             const pdf = new jsPDF(orientation, 'px', [width, height]);
    //             pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    //             pdf.save(`certificate-${item.name}.pdf`);
    //         } else {
    //             const link = document.createElement('a');
    //             link.download = `certificate-${item.name}.png`;
    //             link.href = imgData;
    //             link.click();
    //         }

    //         await new Promise(r => setTimeout(r, 500));
    //     }
    // };



    return (
        <div className="certificates-wrap">
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem', fontFamily: "ui-serif, Georgia, Cambria, Times New Roman, Times, serif", fontSize: "1.875rem" }}>
                <Button onClick={handleDownloadFromBackend} className="flex items-center justify-center space-x-3 px-8 py-4 text-lg text-black font-bold bg-#f3ba18 border-amber-400 rounded-xl shadow-lg">
                    <Download className="w-6 h-6" />
                    <span>Confirm & Download Both Certificates</span>
                </Button>
            </div>

            {/* Certificate 1: Landscape Preview */}
            <div id="certificate1" className="certificate-wrapper" ref={certificate1Ref} style={{ backgroundImage: `url('${API_BASE_URL}/images/template_1.png')` }}>
                <span className="certificate-field text-center cert-title">Jewelry Authenticity Certificate</span>
                <span className="certificate-field cert-number"><strong>Certificate #:</strong> {certificate.certificate_number}</span>
                <span className="certificate-field cert-date"><strong>Date:</strong> {formatDate(certificate.date)}</span>

                <span className="certificate-field item"><strong>Item:</strong> {certificate.item}</span>
                <span className="certificate-field length"><strong>Length:</strong> {certificate.length}</span>
                <span className="certificate-field weight"><strong>Weight:</strong> {certificate.weight}</span>
                <span className="certificate-field gemstone"><strong>Gemstone:</strong> {certificate.gem_stone}</span>
                <span className="certificate-field carat"><strong>Carat Weight:</strong> {certificate.carat_weight} Ct</span>
                <span className="certificate-field color"><strong>Color:</strong> {certificate.color}</span>
                <span className="certificate-field clarity"><strong>Clarity:</strong> {certificate.clarity}</span>
                <span className="certificate-field metal"><strong>Metal Purity:</strong> {certificate.metal_purity}</span>

                <img src={certificate.image_url} className="cert-image" alt="Jewelry" />
                <img src={`${API_BASE_URL}/images/VGL-HOLO.jpg`} className="hologram-landscape" alt="Authentic" />

            </div>

            {/* Certificate 2: Portrait Preview */}
            <div id="certificate2" className="certificate-wrapper" ref={certificate2Ref} style={{ backgroundImage: `url('${backgroundPath2}')` }}>
                <div className="content-overlay">
                    <div className="text-paragraphs">
                        <p>We proudly certify that this jewellery piece <strong>{certificate.item}</strong> is crafted from <strong>{certificate.metal_purity}</strong> and adorned with genuine
                            adorned with genuine <strong>{certificate.gem_stone}</strong>.
                        </p>

                        <p>The main gemstone weighs <strong>{certificate.carat_weight}</strong> carats, featuring a
                            of  carats, featuring a <strong>{certificate.color}</strong> colour and
                            <strong>{certificate.clarity}</strong> ensuring unmatched brilliance and beauty.
                        </p>
                        <p>This certificate guarantees the <strong>authenticity</strong> and
                            <strong>superior quality</strong>
                            of all
                            materials employed. verified by a <strong>certified gemologist</strong>.</p>
                        <p> <strong style={{ color: 'red' }}>Our Promise : </strong>All Our diamonds are <strong>100% Conflict-free</strong>and<strong>ethically sourced</strong>, crafted with integrityand sustainability.</p>
                        <p className='notice' > *** ELECTRONIC COPY - DO NOT RELY SOLELY ON THIS DOCUMENT ***</p>
                    </div>
                    <img src={`${API_BASE_URL}/images/VGL-HOLO.jpg`} className="hologram-portrait" alt="Authentic" /><br />
                    <div className="details-block">
                        Name: <strong>{certificate.certifier_name || 'Valued Customer'}</strong><br />
                        Certificate No: <strong>{certificate.certificate_number}</strong><br />
                        Date: <strong>{formatDate(certificate.date)}</strong>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CertificateDownload;