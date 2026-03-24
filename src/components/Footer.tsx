const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6 text-center">
        <p className="text-muted-foreground font-body text-xs">
          © {new Date().getFullYear()} Dr. AA Usman. All rights reserved.
        </p>
        <p className="text-muted-foreground/50 font-body text-xs mt-1">
          Mapping the Future. Empowering the Nation.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
