// src/components/TestimonialsSection.tsx
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Andi Pratama",
      role: "Software Engineer",
      quote:
        "Materi kursus Golang sangat mendalam dan mudah diikuti. Sangat membantu saya dalam pekerjaan sehari-hari!",
      avatar: "/avatar-male-1.png", // Anda perlu menambahkan gambar ini di folder /public
    },
    {
      name: "Citra Lestari",
      role: "UI/UX Designer",
      quote:
        "Platform ini memiliki antarmuka yang bersih dan intuitif. Saya bisa fokus belajar tanpa gangguan.",
      avatar: "/avatar-female-1.png", // Anda perlu menambahkan gambar ini di folder /public
    },
    {
      name: "Budi Santoso",
      role: "Mahasiswa",
      quote:
        "Sebagai pemula, saya merasa sangat terbantu dengan penjelasan yang runut dan studi kasus yang relevan.",
      avatar: "/avatar-male-2.png", // Anda perlu menambahkan gambar ini di folder /public
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Apa Kata Mereka?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center">
                {/* <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" /> */}
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
