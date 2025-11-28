import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import Image from "next/image";

export default function FeaturesPage() {
  const features = [
    {
      image: "/images/icon-receptionist.webp",
      title: "Personal Receptionist",
      description: "With AnswerOne, get 24/7 access to trained receptionists who prioritize your calls. Their friendly voice, product knowledge, and caring attitude will impress your callers and enhance your company's image."
    },
    {
      image: "/images/icon-answering.webp",
      title: "Answering the Call",
      description: "Our integrated dashboard customizes how we handle your calls. Our friendly receptionists answer with your personal greeting, share info about your company, and ensure your callers feel special and well-served."
    },
    {
      image: "/images/icon-emergency.webp",
      title: "Emergency Response",
      description: "Your clients can connect with a live receptionist 24/7. With 40+ years of experience, we handle medical and urgent calls with care. Our staff stay calm, follow set protocols, and provide the info you need quickly."
    },
    {
      image: "/images/icon-messages.webp",
      title: "Deliver the Messages",
      description: "AnswerOne connects high-priority calls in real-time, prepping you first. We deliver messages via call, text, or email immediately, at intervals, or using a customized combo approach to fit your needs."
    },
    {
      image: "/images/icon-connecting.webp",
      title: "Connecting the Caller",
      description: "With our call patching, connect to important calls instantly. For high-priority clients or emergencies, our receptionists will connect you directly and discreetly, ensuring you never miss a critical call."
    },
    {
      image: "/images/icon-oncall.webp",
      title: "Manage OnCall Schedules",
      description: "On-call schedules are managed efficiently. Our team provide answers in under 10 seconds, using our On-Call Module. We update schedules as needed and store them for future reference."
    },
    {
      image: "/images/icon-dispatch.webp",
      title: "Dispatch Service",
      description: "Our state-of-the-art dashboard keeps track of all your field employees. We deliver specific tasks to assigned staff and dispatch messages, ensuring you always know where your team is."
    },
    {
      image: "/images/icon-screening.webp",
      title: "Caller Screening",
      description: "AnswerOne customizes call handling just for you with digital pop-ups for instructions. We adapt protocols for each person and can tag high-priority calls and connect them directly to your phone."
    },
    {
      image: "/images/icon-hotline.webp",
      title: "Employee Hotline",
      description: "Prevent 2am surprises with AnswerOne's Employee Hotline. Employees can call your dedicated number to report emergencies or absences, letting managers adjust schedules promptly."
    }
  ];

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            FEATURES
          </h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <Image
                src="/images/features-intro.webp"
                alt="Customer service team"
                width={400}
                height={300}
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At AnswerOne, we know that exceptional customer service is key to your business's success. 
                That's why we've designed our telephone answering services to be flexible, efficient, and 
                tailored to meet your unique needs.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                From 24/7 live receptionist support to advanced call management, our features are designed 
                to keep your business running smoothly and your customers happy.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Explore our top nine features below to see how AnswerOne can transform your business communication:
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-brand-red text-white p-8 rounded-lg hover:scale-105 transition-transform duration-300"
              >
                <div className="mb-6">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={80}
                    height={80}
                    className="bg-white rounded-full p-3"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/features-cta.webp"
            alt="Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-brand-red">
            Are You Ready To Give Your Clients the AnswerOne Experience?
          </h2>
          <a 
            href="tel:17187488888"
            className="inline-block bg-brand-red text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase text-lg"
          >
            Click to Call<br />(718) 748-8888
          </a>
        </div>
      </section>
      </main>
      <PageFooter />
    </div>
  );
}
