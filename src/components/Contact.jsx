import useSectionMotion from './useSectionMotion'
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import logo from '../../public/logo.gif';
import facebook from '../../public/icon/facebook.jpg';
import linkdin from '../../public/icon/linkdin.jpg';
import youtube from '../../public/icon/youtube.jpg';
import instagram from '../../public/icon/instagram.jpg';

const FORM_ENDPOINT = 'https://getform.io/f/agdldjpb';

const socialLinks = [
  { name: 'Facebook', url: 'https://facebook.com/', icon: facebook },
  { name: 'LinkedIn', url: 'https://pk.linkedin.com/', icon: linkdin },
  { name: 'YouTube', url: 'https://www.youtube.com/', icon: youtube },
  { name: 'Instagram', url: 'https://www.instagram.com/', icon: instagram },
];

function Contact() {
  const section = useSectionMotion();
  const [theme] = useTheme();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const accentStyle = {
    borderGradient: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
    bgGradient: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (formData.name.length < 5) newErrors.name = "Name must be at least 5 characters.";
    if (formData.message.length < 20) newErrors.message = "Message must be at least 20 characters.";
    if (!formData.email.includes('@')) newErrors.email = "Please enter a valid email address.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors in the form.");
      return;
    }
    setIsSubmitting(true);
    try {
      await axios.post(FORM_ENDPOINT, formData);
      toast.success("Message sent successfully!");
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <section id="Contact" ref={section} className={`w-full py-20 px-4 relative overflow-hidden min-h-screen flex flex-col items-center justify-center`} style={{ backgroundColor: 'transparent' }}>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        data-reveal className="text-center mb-16 z-10"
      >
        <h2 id={theme} className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}>Get In Touch</h2>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Have a question or want to work together?</p>
      </motion.div>

      <div data-reveal className="contact-stage relative w-full max-w-6xl flex flex-col items-center">
        <svg className="signal" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} pathLength="1" style={{ '--strand': i }}
              d={`M0 ${180 + i * 18} C220 ${540 - i * 25} 280 ${40 + i * 12} 600 300 S970 ${570 - i * 20} 1200 ${150 + i * 20}`} />
          ))}
        </svg>

        {/* Central Form Hub */}
        <div
          className="contact-panel relative z-20 w-full max-w-[500px] rounded-2xl shadow-2xl"
          style={{
            padding: '1.5px',
            background: accentStyle.borderGradient
          }}
        >
          <div
            className='p-8 rounded-2xl transition-all duration-300 glass-card backdrop-blur-md'
            style={{
              backgroundColor: 'var(--surface-1)',
              color: 'var(--text-primary)'
            }}
          >
            <div className="text-center mb-6">
              {logo && <img src={logo} alt="Logo" className="w-12 h-12 mx-auto mb-2 object-contain" />}
              <h3 className="text-xl font-bold">Send a Message</h3>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className='text-xs font-semibold mb-1'
                       style={{ color: 'var(--text-muted)' }}
                       htmlFor="name">Name</label>
                <input
                  id="name" name="name" type="text" value={formData.name} onChange={handleChange}
                  placeholder="John Doe"
                  className='p-2 rounded-lg border bg-transparent outline-none transition-all'
                  style={{
                    borderColor: errors.name ? 'var(--error)' : 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                  onFocus={(e) => !errors.name && (e.target.style.borderColor = 'var(--accent-primary)')}
                  onBlur={(e) => !errors.name && (e.target.style.borderColor = 'var(--border-default)')}
                />
                {errors.name && <span style={{ color: 'var(--error)' }} className="text-[10px]">{errors.name}</span>}
              </div>
              <div className="flex flex-col">
                <label className='text-xs font-semibold mb-1'
                       style={{ color: 'var(--text-muted)' }}
                       htmlFor="email">Email</label>
                <input
                  id="email" name="email" type="email" value={formData.email} onChange={handleChange}
                  placeholder="john@example.com"
                  className='p-2 rounded-lg border bg-transparent outline-none transition-all'
                  style={{
                    borderColor: errors.email ? 'var(--error)' : 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                  onFocus={(e) => !errors.email && (e.target.style.borderColor = 'var(--accent-primary)')}
                  onBlur={(e) => !errors.email && (e.target.style.borderColor = 'var(--border-default)')}
                />
                {errors.email && <span style={{ color: 'var(--error)' }} className="text-[10px]">{errors.email}</span>}
              </div>
              <div className="flex flex-col">
                <label className='text-xs font-semibold mb-1'
                       style={{ color: 'var(--text-muted)' }}
                       htmlFor="message">Message</label>
                <textarea
                  id="message" name="message" rows="3" value={formData.message} onChange={handleChange}
                  placeholder="How can I help you?"
                  className='p-2 rounded-lg border bg-transparent outline-none transition-all resize-none'
                  style={{
                    borderColor: errors.message ? 'var(--error)' : 'var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                  onFocus={(e) => !errors.message && (e.target.style.borderColor = 'var(--accent-primary)')}
                  onBlur={(e) => !errors.message && (e.target.style.borderColor = 'var(--border-default)')}
                />
                {errors.message && <span style={{ color: 'var(--error)' }} className="text-[10px]">{errors.message}</span>}
              </div>
              <button
                type="submit" disabled={isSubmitting}
                className='btn-primary w-full'
                style={{
                  opacity: isSubmitting ? 0.5 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        <div className="social-row flex justify-center gap-5 pt-10">
          {socialLinks.map((social, i) => (
              <a
                key={social.name}
                data-reveal={i * 0.045}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group w-12 h-12"
              >
                <div
                  className={`w-full h-full rounded-full flex items-center justify-center border-2 transition-all duration-300 hover:scale-110 shadow-lg backdrop-blur-md ${
                    isDark ? 'border-white/15 hover:border-white/40' : 'border-black/15 hover:border-black/40'
                  }`}
                  style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}
                >
                  <img src={social.icon} alt={social.name} className="w-8 h-8 rounded-full object-cover" />
                </div>
                <div
                  className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity ${
                    isDark ? 'bg-white/10 text-white' : 'bg-black/10 text-gray-800'
                  }`}
                >
                  {social.name}
                </div>
              </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Contact;
