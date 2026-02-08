import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white border-t border-neutral-700">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        
        {/* Brand */}
        <div className="space-y-2 md:col-span-1">
          <h2 className="text-lg font-bold">Victoria Beauty & Aesthetics</h2>
          <p className="text-neutral-400 text-sm">
            © {new Date().getFullYear()}
          </p>
        </div>

        {/* Contact */}
        <div className="space-y-2 md:col-span-1">
          <h3 className="font-semibold text-pink-400">Contact Us</h3>
          <p className="flex items-center gap-2">
            <FaWhatsapp className="text-green-500" />
            <a href="https://wa.me/447944151416" target="_blank" rel="noopener noreferrer">
              07944 151416
            </a>
          </p>
          <p className="text-neutral-400 text-sm">Available 9am - 7pm</p>
        </div>

        {/* Social Media */}
        <div className="space-y-2 md:col-span-1">
          <h3 className="font-semibold text-pink-400">Follow Us</h3>
          <div className="flex gap-4 text-2xl">
            <a href="https://www.instagram.com/victoriab_aesthetics?igsh=Yjl0M3Exb2cwbXg4" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="hover:text-pink-500 transition" />
            </a>
            <a href="https://www.tiktok.com/@victoriab_aesthetics?_r=1&_t=ZS-93lCC9U0fdw" target="_blank" rel="noopener noreferrer">
              <FaTiktok className="hover:text-pink-500 transition" />
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="md:col-span-2 w-full h-96 md:h-full rounded-xl overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.543325651898!2d-0.10866968400249725!3d51.45927417962556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604e17e9fbb5f%3A0x3e90b0cbb20d2a8!2s214%20Coldharbour%20Lane%2C%20London%20SW9%208SA!5e0!3m2!1sen!2sus!4v1706112345678!5m2!1sen!2sus"
            className="w-full h-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Victoria Beauty Location"
          ></iframe>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-neutral-700 mt-8 py-4 text-center text-sm text-neutral-500">
        Designed & Developed by Victoria Beauty Web Team
      </div>
    </footer>
  );
}
