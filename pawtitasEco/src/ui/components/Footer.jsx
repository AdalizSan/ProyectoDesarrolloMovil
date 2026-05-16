import { mockSocialLinks, mockLocation } from '../../infrastructure/services/vendorService';

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Empresa */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span></span>Pawtitas Eco
            </h3>
            <p className="text-gray-300 text-sm">
              Pañales de alta calidad para tus mascotas. Diseñados con amor y responsabilidad ambiental.
            </p>
          </div>

          {/* Ubicación */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Ubicación</h4>
            <div className="text-sm text-gray-300">
              <p className="mb-2"> {mockLocation.address}</p>
              <p className="mb-2"> {mockLocation.phone}</p>
              <p> {mockLocation.hours}</p>
            </div>
          </div>

          {/* Redes Sociales */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              {mockSocialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:opacity-70 transition"
                  title={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300 text-sm">

        </div>
      </div>
    </footer>
  );
}
