function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer>
            <p>&copy; {currentYear} Robert Bean</p>
        </footer>
    );
}

export default Footer;
