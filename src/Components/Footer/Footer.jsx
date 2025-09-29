import React, { useState, useEffect } from "react";
import { FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io5";
import { Mail, MapPin } from "lucide-react";
import { FiPhoneCall } from "react-icons/fi";

const Link = ({children, className, onMouseEnter, onMouseLeave }) => (
  <span className={className} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
    {children}
  </span>
);

export default function Footer() {
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const socialIcons = [
    { Icon: IoLogoFacebook, name: "facebook" },
    { Icon: FaLinkedinIn, name: "linkedin" },
    { Icon: FaTwitter, name: "twitter" },
    { Icon: FaInstagram, name: "instagram" },
  ];

  const services = ["Plumbing", "Drainage", "Bathrooms", "Commercial"];
  const usefulLinks = ["Contact Us", "Updates", "About Us", "Rates"];
  const customerLinks = ["Customer Services", "Updates", "Locations", "Sitemap"];

  return (
    <footer className="bg-white py-8 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className={`max-w-7xl mx-auto transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 sm:gap-12">
          <div className="lg:col-span-4">
            <div className="inline-block mb-4 sm:mb-5">
              <h2 className="text-xl md:text-3xl font-bold">Business Logo</h2>
            </div>
            <div className="flex space-x-4">
              {socialIcons.map(({ Icon, name }) => (
                <button
                  key={name}
                  onMouseEnter={() => setHoveredIcon(name)}
                  onMouseLeave={() => setHoveredIcon(null)}
                  className={`transition-all duration-300 transform cursor-pointer ${hoveredIcon === name ? "scale-125 -translate-y-1" : "scale-100"}`}
                  aria-label={name}
                >
                  <Icon size={18} className="text-black hover:text-gray-600 sm:w-5 sm:h-5" />
                </button>
              ))}
            </div>
          </div>
       <div className=" lg:col-span-4">
        <div className="grid grid-cols-1  sm:grid-cols-12 gap-12 lg:gap-0">
              {/* Our Services */}
          <div className=" sm:col-span-6 lg:col-span-4 space-y-4 lg:space-y-8">
            <h3 className="footerHeading">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#"
                    onMouseEnter={() => setHoveredLink(service)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`footerLink ${hoveredLink === service ? "lg:translate-x-2 font-medium" : ""}`}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className=" sm:col-span-6 lg:col-span-8">
          <div className="grid grid-cols-8">
          <div className=" col-span-4 space-y-4 lg:space-y-8">
            <h3 className="footerHeading">Useful Links</h3>
            <ul className="space-y-2">
              {usefulLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    onMouseEnter={() => setHoveredLink(link)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`footerLink ${hoveredLink === link ? "lg:translate-x-2 font-medium" : ""}`}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:block  col-span-4 space-y-4 lg:space-y-8">
            <h3 className="font-semibold text-sm text-black opacity-0">Customer Services</h3>
            <ul className="space-y-2">
              {customerLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    onMouseEnter={() => setHoveredLink(link)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`footerLink ${hoveredLink === link ? "lg:translate-x-2 font-medium" : ""}`}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          </div>
          </div>
        </div>
    </div>
          <div className="lg:col-span-4 space-y-4 lg:space-y-8  lg:border-transparent lg:justify-self-end">
            <h3 className="footerHeading">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 group">
                <MapPin size={16} className="footerIcon" />
                <p className="text-sm font-semibold text-Charcoal">1 Sail Street, London, SE11 6NQ</p>
              </div>
              <div className="flex items-center space-x-3 group">
                <Mail size={16} className="footerIcon" />
                <span className="iconText">
                  enquiries@PlumbingPros.com
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <FiPhoneCall size={16} className="footerIcon" />
                <span className="iconText">
                  020 4527 6474
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
          <p className="text-sm text-Charcoal opacity-50">© Plumbing Pros. All Rights Reserved</p>
          <p className="text-sm text-Charcoal opacity-50">Website by IH Adventure And Creative</p>
          
        </div>
      </div>
    </footer>
  );
}