import Image from "next/image";
import Link from "next/link";

export default function PageFooter() {
  return (
    <footer className="bg-brand-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="text-lg mb-4">
              In business since 1967, AnswerOne is the most experienced answering service in the
              New York area.
            </p>
            <p className="text-lg italic">
              We do more than answer the phones, "we make you and your company look good."
            </p>
          </div>

          <div className="text-center">
            <Image
              src="https://ext.same-assets.com/2157481122/2363455563.webp"
              alt="AnswerOne logo"
              width={200}
              height={60}
              className="mx-auto mb-4"
            />
            <p className="mb-2">7014 13th Avenue, Brooklyn NY 11228</p>
            <p className="mb-4">+1 (718) 748-8888 phone</p>
            <div className="flex justify-center gap-4">
              <Link href="/terms-conditions" className="hover:underline">Terms & Conditions</Link>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            </div>
          </div>

          <div className="md:text-right">
            <p className="mb-2">AnswerOne™ is a registered trademark of AnswerOne Inc.</p>
            <p>© Copyright 2025. AnswerOne Inc.<br />All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
