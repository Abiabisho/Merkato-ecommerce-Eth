import React from "react";

export default function AliExpressFooter() {
  return (
    <footer className="bg-[#f5f5f5] text-[#666] border-t border-[#e5e5e5] text-xs pt-10 pb-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* 4 Main Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#e0e0e0]">
          {/* Help Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 text-sm">Help</h4>
            <ul className="space-y-1.5 text-neutral-600 text-[11px]">
              <li className="hover:text-black cursor-pointer">Help Center</li>
              <li className="hover:text-black cursor-pointer">Disputes & Reports</li>
              <li className="hover:text-black cursor-pointer">Return & refund policy</li>
              <li className="hover:text-black cursor-pointer">Report IPR infringement</li>
              <li className="hover:text-black cursor-pointer">DSA/OSA Information</li>
              <li className="hover:text-black cursor-pointer">Integrity Compliance</li>
              <li className="hover:text-black cursor-pointer">Transparency Center</li>
              <li className="hover:text-black cursor-pointer">Submit report (non-registered users)</li>
              <li className="hover:text-black cursor-pointer">Return Policy</li>
            </ul>
          </div>

          {/* AliExpress Multi-Language Sites */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 text-sm">AliExpress Multi-Language Sites</h4>
            <ul className="space-y-1.5 text-neutral-600 text-[11px]">
              <li className="hover:text-black cursor-pointer">Russian, Portuguese, Spanish</li>
              <li className="hover:text-black cursor-pointer">French, German, Italian</li>
              <li className="hover:text-black cursor-pointer">Dutch, Turkish, Japanese</li>
              <li className="hover:text-black cursor-pointer">Korean, Thai, Vietnamese</li>
              <li className="hover:text-black cursor-pointer">Arabic, Hebrew, Polish</li>
              <li className="hover:text-black cursor-pointer font-semibold text-neutral-900">
                Amharic (አማርኛ) - Addis Merkato Hub
              </li>
            </ul>
          </div>

          {/* Browse by Category */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 text-sm">Browse by Category</h4>
            <ul className="space-y-1.5 text-neutral-600 text-[11px]">
              <li className="hover:text-black cursor-pointer">All Popular, Product, Promotion</li>
              <li className="hover:text-black cursor-pointer">Low Price, Great Value, Reviews</li>
              <li className="hover:text-black cursor-pointer">Electronics & Solar Hub</li>
              <li className="hover:text-black cursor-pointer">Apparel & Traditional Weaving</li>
              <li className="hover:text-black cursor-pointer">Highland Leathercrafts</li>
              <li className="hover:text-black cursor-pointer">Single-Origin Yirgacheffe & Spices</li>
            </ul>
          </div>

          {/* Alibaba Group */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 text-sm">Alibaba Group</h4>
            <ul className="space-y-1.5 text-neutral-600 text-[11px]">
              <li className="hover:text-black cursor-pointer">Alibaba Group Website, AliExpress</li>
              <li className="hover:text-black cursor-pointer">Alimama, Fliggy, Alibaba Cloud</li>
              <li className="hover:text-black cursor-pointer">Alibaba International, AliTelecom</li>
              <li className="hover:text-black cursor-pointer">DingTalk, Juhuasuan</li>
              <li className="hover:text-black cursor-pointer">Taobao Marketplace, Tmall</li>
              <li className="hover:text-black cursor-pointer">Taobao Global, AliOS, 1688</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Copyright & Links (Exact from Photo) */}
        <div className="pt-6 space-y-3 text-[11px] text-neutral-500">
          <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center md:justify-start">
            <span className="hover:text-black cursor-pointer">Intellectual Property Protection</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Privacy Policy</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Sitemap</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Terms of Use</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Information for EU consumers</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Legal Information / Imprint</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Transaction Services Agreement</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">Terms and Conditions for EU/EEA/UK Consumers</span>
            <span>-</span>
            <span className="hover:text-black cursor-pointer">User Information Legal Enquiry Guide</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-neutral-400 text-[10px] gap-2 pt-2 border-t border-neutral-200">
            <div>
              © 2010-2025 AliExpress.com. All rights reserved. 增值电信业务经营许可证 浙B2-20120091-8 浙公网安备33010802014622号 浙ICP备2024067534号-11
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Telebirr & CBE Birr Integrated</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
