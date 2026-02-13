function Contact() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
          Get in <span className="text-primary">touch</span>
        </h1>
        <p className="text-xl text-warm-gray font-open">
          We'd love to hear from you. Send us a message and we'll respond as
          soon as possible.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="card">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">
                Your name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-soft-cream border border-rose-dawn rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">
                Email address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-soft-cream border border-rose-dawn rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">
                Message
              </label>
              <textarea
                rows="4"
                className="w-full px-4 py-3 bg-soft-cream border border-rose-dawn rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none"
                placeholder="Tell us what you're thinking..."
              ></textarea>
            </div>
            <button type="submit" className="w-full btn-primary">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <div className="card bg-deep-teal/5">
            <h3 className="text-lg font-semibold text-secondary mb-4">
              Visit us
            </h3>
            <p className="text-warm-gray mb-2">123 Innovation Street</p>
            <p className="text-warm-gray">San Francisco, CA 94105</p>
          </div>

          <div className="card bg-slate-blue/5">
            <h3 className="text-lg font-semibold text-secondary mb-4">
              Contact info
            </h3>
            <p className="text-warm-gray mb-2">hello@myapp.com</p>
            <p className="text-warm-gray">+1 (555) 123-4567</p>
          </div>

          <div className="card bg-coral/5">
            <h3 className="text-lg font-semibold text-secondary mb-4">
              Follow us
            </h3>
            <div className="flex space-x-4">
              <span className="text-warm-gray hover:text-primary transition-colors cursor-pointer">
                Twitter
              </span>
              <span className="text-warm-gray hover:text-primary transition-colors cursor-pointer">
                GitHub
              </span>
              <span className="text-warm-gray hover:text-primary transition-colors cursor-pointer">
                LinkedIn
              </span>
              <span className="text-warm-gray hover:text-primary transition-colors cursor-pointer">
                Instagram
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
