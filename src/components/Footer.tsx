const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-12">
      <div className="container mx-auto text-center text-sm">
        <p>
          &copy; {new Date().getFullYear()} LMS Platform. All rights reserved.
        </p>
        <p>Built with Next.js, Go, and ❤️</p>{" "}
      </div>
    </footer>
  );
};

export default Footer;
