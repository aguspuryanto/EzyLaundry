import { useState, useRef } from 'react';
import { Camera, MapPin, CheckCircle2 } from 'lucide-react';

export default function Attendance() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera", err);
      alert("Gagal mengakses kamera. Pastikan izin telah diberikan.");
    }
  };

  const takePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('decision');
      const ctx2d = canvas.getContext('2d');
      if (ctx2d) {
        ctx2d.drawImage(videoRef.current, 0, 0);
        setPhoto(canvas.toDataURL('image/jpeg'));
        
        // Stop stream
        stream?.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Absensi Harian</h1>
      <p className="text-sm text-slate-500 mb-8">Wajib absen dengan foto selfie di lokasi outlet.</p>

      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        <div className="w-64 h-64 bg-slate-100 rounded-full overflow-hidden shadow-inner border-4 border-white relative flex items-center justify-center">
          {photo ? (
            <img src={photo} alt="Selfie" className="w-full h-full object-cover" />
          ) : stream ? (
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform -scale-x-100" />
          ) : (
            <button onClick={startCamera} className="flex flex-col items-center text-slate-400 gap-2">
              <Camera size={40} />
              <span className="text-xs font-semibold">Buka Kamera</span>
            </button>
          )}
        </div>

        <div className="w-full px-6 flex flex-col gap-4">
          <div className="bg-blue-50/50 rounded-2xl p-4 flex gap-3 items-center text-blue-700">
             <MapPin size={20} className="shrink-0" />
             <p className="text-xs font-medium">Lokasi: Outlet Pusat Jl. Sudirman (Akurat)</p>
          </div>

          {!photo && stream && (
            <button 
              onClick={takePhoto}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-md active:scale-95 transition-all"
            >
              Ambil Foto Selfie
            </button>
          )}

          {photo && (
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setPhoto(null)}
                className="py-4 bg-slate-200 text-slate-700 rounded-2xl font-bold active:scale-95 transition-all"
              >
                Ulangi
              </button>
              <button 
                className="py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <CheckCircle2 size={20} />
                Absen Masuk
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
