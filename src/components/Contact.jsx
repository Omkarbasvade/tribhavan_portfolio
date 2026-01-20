import React from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  // Pre-filled WhatsApp message (optional)
  const whatsappMessage = encodeURIComponent(
    "Hello Tribhuvan, I visited your portfolio and would like to connect."
  );

  // Handle form submission
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",  // EmailJS service ID
        "YOUR_TEMPLATE_ID", // EmailJS template ID
        e.target,
        "YOUR_PUBLIC_KEY"   // EmailJS public key
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          e.target.reset(); // Clear form after sending
        },
        (error) => {
          alert("Oops! Something went wrong: " + error.text);
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Contact
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Feel free to reach out for collaborations or just a friendly hello.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Left: Contact Info */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">
              Let’s Talk
            </h3>

            <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
              I’m always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>

            <div className="mt-8 space-y-4 text-gray-700">
              <div>
                <span className="font-medium">Name:</span> Tribhuvan
              </div>
              <div>
                <span className="font-medium">Location:</span> India
              </div>
              <div>
                <span className="font-medium">Email:</span>{" "}
                <a
                  href="mailto:tribhavanpatil@gmail.com?subject=Portfolio%20Inquiry"
                  className="text-blue-600 hover:underline"
                >
                  tribhavanpatil@gmail.com
                </a>
              </div>
              <div>
                <span className="font-medium">WhatsApp:</span>{" "}
                <a
                  href={`https://wa.me/919322044324?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <form className="space-y-6" onSubmit={sendEmail}>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Write your message..."
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 text-white
                font-medium rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
