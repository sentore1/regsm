import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer id="footer" className="bg-[#f7f8fa] border-t border-gray-200/80 pt-14 pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 5-column links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 pb-12 border-b border-gray-200/80 text-xs">

          {/* Company */}
          <div>
            <h3 className="font-semibold text-[#111827] mb-3.5">Company</h3>
            <ul className="space-y-2.5 text-[#6b7280]">
              <li><Link href="/about" className="hover:text-[#111827] transition-colors">About REGSM</Link></li>
              <li><Link href="/editorial-policies" className="hover:text-[#111827] transition-colors">Editorial Policies</Link></li>
              <li><Link href="/open-access" className="hover:text-[#111827] transition-colors">Open Access</Link></li>
            </ul>
          </div>

          {/* Journals */}
          <div>
            <h3 className="font-semibold text-[#111827] mb-3.5">Journals</h3>
            <ul className="space-y-2.5 text-[#6b7280]">
              <li><Link href="/journals/afrotropical-environment-and-wildlife" className="hover:text-[#111827] transition-colors">AEW</Link></li>
              <li><Link href="/journals/issues-and-perspectives-on-african-science" className="hover:text-[#111827] transition-colors">IPAS</Link></li>
              <li><Link href="/journals/theriologica-africana" className="hover:text-[#111827] transition-colors">Theriologica Africana</Link></li>
            </ul>
          </div>

          {/* Authors */}
          <div>
            <h3 className="font-semibold text-[#111827] mb-3.5">Authors</h3>
            <ul className="space-y-2.5 text-[#6b7280]">
              <li><Link href="/auth/register" className="hover:text-[#111827] transition-colors">Submit Manuscript</Link></li>
              <li><Link href="/track" className="hover:text-[#111827] transition-colors">Track Submission</Link></li>
              <li><Link href="/author-guidelines" className="hover:text-[#111827] transition-colors">Author Guidelines</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-[#111827] mb-3.5">Support</h3>
            <ul className="space-y-2.5 text-[#6b7280]">
              <li><Link href="/contact" className="hover:text-[#111827] transition-colors">Contact Us</Link></li>
              <li><Link href="/help" className="hover:text-[#111827] transition-colors">Help Center</Link></li>
              <li><Link href="/faq" className="hover:text-[#111827] transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-[#111827] mb-3.5">Connect</h3>
            <ul className="space-y-2.5 text-[#6b7280]">
              <li>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#111827] transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#111827] transition-colors">
                  Twitter / X
                </a>
              </li>
              <li>
                <a href="https://www.researchgate.net" target="_blank" rel="noopener noreferrer" className="hover:text-[#111827] transition-colors">
                  ResearchGate
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6b7280]">
          <div>© 2026 REGSM Publishing. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#111827] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#111827] transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
