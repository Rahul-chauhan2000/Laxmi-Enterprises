import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';

const IdCard = () => {
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolTagline: '',
    studentName: '',
    fatherName: '',
    idNo: '',
    dob: '',
    bloodGroup: '',
    phone: '',
    address: '',
    principalName: '',
    photo: null,
  });

  const idCardRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (idCardRef.current) {
      html2canvas(idCardRef.current, {
        scale: 3, // Very high quality
        useCORS: true,
        backgroundColor: '#ffffff',
      }).then((canvas) => {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = `${formData.studentName || 'id-card'}.png`;
        link.click();
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl items-start">
        {/* Form Section */}
        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-blue-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Generate ID Card</h2>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">School / College Name</label>
              <input
                type="text"
                name="schoolName"
                
                value={formData.schoolName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Tagline</label>
              <input
                type="text"
                name="schoolTagline"
             
                value={formData.schoolTagline}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Student Name</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Father's Name</label>
              <input
                type="text"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">ID No.</label>
              <input
                type="text"
                name="idNo"
                value={formData.idNo}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Date of Birth</label>
              <input
                type="text"
                name="dob"
                
                value={formData.dob}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Blood Group</label>
              <input
                type="text"
                name="bloodGroup"
                
                value={formData.bloodGroup}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Address</label>
              <textarea
                name="address"
                rows="2"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200 resize-none"
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Principal Name</label>
              <input
                type="text"
                name="principalName"
                value={formData.principalName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Student Photo</label>
              <label className="flex items-center justify-center w-full h-[52px] px-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors group">
                <span className="text-slate-500 text-sm group-hover:text-blue-600 font-medium">Click to upload photo</span>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            </div>
          </form>
        </div>

        {/* ID Card Preview Section */}
        <div className="sticky top-24 flex flex-col items-center">
          <div 
            ref={idCardRef} 
            className="bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] w-[320px] h-[520px] font-sans overflow-hidden border border-slate-100 flex flex-col relative"
            style={{ borderRadius: '4px' }}
          >
            
            <div className="bg-[#6390e9] py-4 px-2 flex items-center relative">
              {/* Logo Mock */}
              {/* <div className="w-14 h-14 bg-white rounded-full flex flex-col items-center justify-center absolute left-2 border-2 border-blue-900 shadow-sm">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-black text-lg mb-0.5"></div>
              </div> */}
              
              <div className="flex-grow text-center ml-12">
                <h3 className="text-white font-extrabold text-[15px] leading-tight uppercase tracking-tight">
                  {formData.schoolName || ''}
                </h3>
              </div>
            </div>

            {/* Tagline */}
            <div className="text-center py-1.5 italic text-slate-700 text-[11px] font-bold border-b border-slate-50 bg-slate-50/50">
              {formData.schoolTagline || ''}
            </div>

            {/* Title Bar - Orange with Curve */}
            <div className="mt-3 relative h-8 flex items-center">
              <div className="bg-[#f97316] text-white py-1.5 px-10 text-[11px] font-black uppercase rounded-r-full shadow-md z-10">
                STUDENT ID CARD
              </div>
              {/* Curve design on left */}
              <div className="absolute top-[-30px] left-0 w-24 h-24 bg-[#f97316] opacity-10 rounded-full -translate-x-12 z-0"></div>
            </div>

            {/* Photo Section */}
            <div className="flex justify-center mt-6">
              <div className="w-36 h-40 bg-[#f0f9ff] rounded-3xl border-[6px] border-[#7dd3fc] flex items-center justify-center overflow-hidden shadow-md">
                {formData.photo ? (
                  <img src={formData.photo} alt="Student" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-blue-300 flex flex-col items-center">
                    <svg className="w-16 h-16 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                    <span className="text-[9px] font-black uppercase tracking-widest mt-1">Photo</span>
                  </div>
                )}
              </div>
            </div>

            {/* Details Section */}
            <div className="px-8 mt-6 flex-grow">
              <div className="space-y-1.5 text-[12px] font-bold text-slate-900">
                <div className="flex items-start">
                  <span className="w-24 shrink-0">Name</span>
                  <span className="mr-3">:</span>
                  <span className="uppercase text-[13px]">{formData.studentName || ''}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-24 shrink-0">Father</span>
                  <span className="mr-3">:</span>
                  <span>{formData.fatherName || ''}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-24 shrink-0">ID No.</span>
                  <span className="mr-3">:</span>
                  <span>{formData.idNo || ''}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-24 shrink-0">Date of Birth</span>
                  <span className="mr-3">:</span>
                  <span>{formData.dob || ''}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-24 shrink-0">Blood Group</span>
                  <span className="mr-3">:</span>
                  <span>{formData.bloodGroup || ''}</span>
                </div>
                <div className="flex items-start">
                  <span className="w-24 shrink-0">Phone</span>
                  <span className="mr-3">:</span>
                  <span>{formData.phone || ''}</span>
                </div>
                
                <div className="pt-2 border-t border-slate-100">
                  <p className="leading-tight">
                    Address : <span className="font-semibold text-slate-700">{formData.address || ''}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Footer with Orange Wave */}
            <div className="relative h-24 mt-auto">
              <div className="absolute bottom-0 left-0 w-full h-12 bg-[#f97316] rounded-t-[60px] flex items-end justify-center pb-2">
                {/* Principal Sign on right */}
                <div className="absolute bottom-6 right-8 text-right group">
                  <div className="relative inline-block px-4">
                    <span className="font-serif italic font-bold text-xl text-black select-none leading-none">
                      {formData.principalName || ''}
                    </span>
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-black opacity-60"></div>
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-wider text-black mt-2">Principal</p>
                </div>
              </div>
            </div>
          </div>
          
          <button
            onClick={handleDownload}
            className="mt-10 bg-[#1e3a8a] text-white px-12 py-4 rounded-2xl shadow-xl hover:bg-blue-900 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 font-black uppercase tracking-widest flex items-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download ID Card
          </button>
          <p className="text-slate-400 text-xs mt-4 font-medium italic">High resolution PNG will be generated</p>
        </div>
      </div>
    </div>
  );
};

export default IdCard;
