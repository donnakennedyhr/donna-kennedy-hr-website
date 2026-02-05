export default function LogoSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold mb-2" style={{ color: '#1D2D44' }}>
            Professional Memberships & Accreditations
          </h3>
          <p className="text-lg" style={{ color: '#3D5A80' }}>
            Proud member of leading professional bodies
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-16">
          <div className="flex flex-col items-center group">
            <div className="h-24 w-48 flex items-center justify-center p-4 rounded-xl transition-all duration-300 group-hover:shadow-lg" style={{ backgroundColor: '#FFF8F3' }}>
              <img
                src="/logos/cipd.png"
                alt="CIPD - Chartered Institute of Personnel and Development"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="mt-3 text-sm font-medium" style={{ color: '#3D5A80' }}>
              Associate Member
            </p>
          </div>

          <div className="flex flex-col items-center group">
            <div className="h-24 w-48 flex items-center justify-center p-4 rounded-xl transition-all duration-300 group-hover:shadow-lg" style={{ backgroundColor: '#FFF8F3' }}>
              <img
                src="/logos/emcc_accreditation_-_logo_-_eia_-_colour_-_clear_background_-_sp.png"
                alt="EMCC - European Mentoring and Coaching Council"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="mt-3 text-sm font-medium" style={{ color: '#3D5A80' }}>
              Senior Practitioner Coach
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
