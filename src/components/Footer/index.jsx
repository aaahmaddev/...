import { NavLink } from 'react-router-dom';
import './main.css'

import FooterLogo from '../../assets/Images/Frame.webp';
import Facebook from '../../assets/Images/facebook.svg';
import Twitter from '../../assets/Images/twitter.svg';
import LinkedIn from '../../assets/Images/linkedin.svg';
import Instagram from '../../assets/Images/instagram.svg';
import YouTube from '../../assets/Images/youtube.svg';
import Pinterest from '../../assets/Images/pinterest.svg';


const Footer = () => {
    return (
        <footer>
            {/* Footer section */}
            <div className="container">
                <div className="footer-section mt-5 d-flex flex-wrap justify-content-center align-items-center">
                    <div className="row justify-content-center">
                        {/* Logo Section */}
                        <div className="footer-logo-box col-12 col-md-2 col-lg-0 mb-4 mb-md-0 d-flex align-items-center justify-content-md-start justify-content-center" data-aos="fade-right">
                            <img
                                src={FooterLogo}
                                alt="Logo"
                                className="footer-logo img-fluid"
                            />
                        </div>
                        {/* Links (Pages) */}
                        <div className="link col-12 col-md-2 mb-4 mb-md-0 d-flex justify-content-center" id="link-second" data-aos="fade-up">
                            <ul className="list-unstyled">
                                <li className='ms-0 ms-lg-5'><NavLink to='/about' id="nav" className="mt-2" href="#">HAQIMIZDA</NavLink></li>
                                <li className='ms-0 ms-lg-5'><NavLink to='/service' id="nav" className="mt-2" href="#">XIZMATLAR</NavLink></li>
                                <li className='ms-0 ms-lg-5'><NavLink to='/news' id="nav" className="mt-2" href="#">YANGILIKLAR</NavLink></li>
                                <li className='ms-0 ms-lg-5'><NavLink id="nav" className="mt-2" href="#">REKLAMA</NavLink></li>
                                <li className='ms-0 ms-lg-5'><NavLink id="nav" className="mt-2" href="#">QO'SHILISH</NavLink></li>
                            </ul>
                        </div>
                        {/* Links (FAQ & others) */}
                        <div
                            className="link col-12 col-md-4 px-5 mb-4 mb-md-0 d-flex justify-content-center"
                            id="link-href" data-aos="fade-up"
                        >
                            <ul className="list-unstyled">
                                <li><NavLink id="nav" className="mt-2" href="#">F.A.Q</NavLink></li>
                                <li><NavLink id="nav" className="mt-2" href="#">XARITADA</NavLink></li>
                                <li><NavLink id="nav" className="mt-2" href="#">SHARTLAR</NavLink></li>
                                <li><NavLink id="nav" className="mt-2" href="#">HUQUQLAR</NavLink></li>
                            </ul>
                        </div>
                        {/* Social Media Section */}
                        <div className="midle-part col-6 col-md-8 col-lg-4 text-center">
                            <div className="middle-inner" data-aos="fade-up">
                                <p className="media-section-text col-12">IJTIMOIY TARMOQLAR</p>
                                <div className="social-icons mb-4 d-flex justify-content-center">
                                    <a id='btn' className="facebook" href="#"><img src={Facebook} alt="Facebook" className="icon-a me-2" /></a>
                                    <a id='btn' href="#"><img src={Twitter} alt="Twitter" className="icon-a me-2" /></a>
                                    <a id='btn' href="#"><img src={LinkedIn} alt="LinkedIn" className="icon-a me-2" /></a>
                                    <a id='btn' href="#"><img src={Instagram} alt="Instagram" className="icon-a me-2" /></a>
                                    <a id='btn' href="#"><img src={YouTube} alt="YouTube" className="icon-a me-2" /></a>
                                    <a id='btn' href="#"><img src={Pinterest} alt="Pinterest" className="icon-a me-2" /></a>
                                </div>
                            </div>
                            <div className="form-button" data-aos="fade-up">
                                <button id='btn' className="send-button col-4 w-30 col-7 col-md-6 w-100">KIRISH</button>
                            </div>
                        </div>
                    </div>
                    {/* Footer Bottom Text */}
                    <div className="footer-bottmom-box text-center" data-aos="fade-up">
                        <div className="footer-line"></div>
                        <p className="footer-bottom-text text-white mt-5 text-center">
                            2025 ©ITVR LANDING PAGE - ZINE. E. TOMONIDAN YARATILGAN - BARCHA HUQUQLAR SAQLANADI
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;