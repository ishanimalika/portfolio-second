import React, { useEffect, useRef } from "react";
import profileImg from '../assets/images/about/profile_image.jpg'
import p1 from "../assets/images/portfolio/Food Delivery App.png"
import p2 from "../assets/images/portfolio/MB Foods.png"
import p3 from "../assets/images/portfolio/coffe website.png"
import p6 from "../assets/images/portfolio/banner.jpg"
import p7 from "../assets/images/portfolio/clasifields.png"
import p8 from "../assets/images/portfolio/header_logo.jpg"
import p9 from "../assets/images/portfolio/logo_white_black.png"
import p10 from "../assets/images/portfolio/main banner.png"
import p11 from "../assets/images/portfolio/offer banner.jpg"
import CV from "../assets/download/malki_bhagya_CV.pdf"



function Main() {

  const skillsRef = useRef(null);

  useEffect(() => {
    const bars = skillsRef.current.querySelectorAll(".progress-bar");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bars.forEach((bar) => {
              const value = bar.getAttribute("aria-valuenow");
              bar.style.width = value + "%";
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) observer.observe(skillsRef.current);
  }, []);

  return (
    <div>
      	{/*welcome-hero start */}
		<section id="welcome-hero" className="welcome-hero">
			<div className="container">
				<div className="row">
					<div className="col-md-12 text-center">
						<div className="header-text">
							<h2>Hello <span>,</span> i am <br /> malki <br /> Bhagya<span>.</span>   </h2>
							<p>ui/ux designer and digital marketer</p>
							<a href={CV} download>download resume</a>
						</div>
					</div>
				</div>
			</div>

		</section>
		{/*welcome-hero end */}

        {/* about start */}
        <section id="about" className="about">
        <div className="section-heading text-center">
            <h2>About Me</h2>
        </div>
        <div className="container">
            <div className="about-content">
            <div className="row">
                <div className="col-sm-6">
                <div className="single-about-txt">
                    <h3>
                    I am a creative <span>UI/UX Designer</span> and <span>Digital Marketer</span> with a passion for blending design and strategy.
                    </h3>
                    <p>
                    I specialize in crafting user-friendly, modern interfaces and building digital marketing strategies that drive results. 
                    With expertise in user research, wireframing, branding, SEO, and social media marketing, I aim to create designs and campaigns 
                    that not only look great but also deliver real business value.  
                    My goal is to help brands connect with their audiences through engaging digital experiences and impactful online presence. 
                    </p>
                    <div className="row">
                    <div className="col-sm-4">
                        <div className="single-about-add-info">
                        <h3>Phone</h3>
                        <p>+94713687021</p>
                        </div>
                    </div>
                    <div className="col-sm-4">
                        <div className="single-about-add-info">
                        <h3>Email</h3>
                        <p>malkibhagya112@gmail.com</p>
                        </div>
                    </div>
                    <div className="col-sm-4">
                        <div className="single-about-add-info">
                        <h3>Location</h3>
                        <p>Badulla</p>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
                <div className="col-sm-offset-1 col-sm-5">
                <div className="single-about-img">
                    <img src={profileImg} alt="profile_image" />
                    <div className="about-list-icon">
                    <ul>
                        <li>
                        <a href="https://facebook.com/" target="_blank" rel="noreferrer">
                            <i className="fa fa-facebook" aria-hidden="true"></i>
                        </a>
                        </li>
                        <li>
                        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                            <i className="fa fa-linkedin" aria-hidden="true"></i>
                        </a>
                        </li>
                        <li>
                        <a href="https://twitter.com/" target="_blank" rel="noreferrer">
                            <i className="fa fa-twitter" aria-hidden="true"></i>
                        </a>
                        </li>
                        <li>
                        <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                            <i className="fa fa-instagram" aria-hidden="true"></i>
                        </a>
                        </li>
                        <li>
                        <a href="https://dribbble.com/" target="_blank" rel="noreferrer">
                            <i className="fa fa-dribbble" aria-hidden="true"></i>
                        </a>
                        </li>
                    </ul>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>
        {/* about end */}

        {/* education start */}
		<section id="education" className="education">
			<div className="section-heading text-center">
				<h2>education</h2>
			</div>
			<div className="container">
				<div className="education-horizontal-timeline">
					<div className="row">
						<div className="col-sm-4">
							<div className="single-horizontal-timeline">
								<div className="experience-time">
									<h2>2020 - 2022</h2>
									<h3>G.C.E. Advanced Level</h3>
								</div>

								<div className="timeline-horizontal-border">
									<i className="fa fa-circle" aria-hidden="true"></i>
									<span className="single-timeline-horizontal"></span>
								</div>
								<div className="timeline">
									<div className="timeline-content">
										<h4 className="title">
											B/Thissapura National School
										</h4>
										<h5>Badulla Sri Lanka</h5>
									</div>
								</div>
							</div>
						</div>
						<div className="col-sm-4">
							<div className="single-horizontal-timeline">
								<div className="experience-time">
									<h2>2022 - 2025</h2>
									<h3>Higher National Deploma in Information Technology</h3>
								</div>

								<div className="timeline-horizontal-border">
									<i className="fa fa-circle" aria-hidden="true"></i>
									<span className="single-timeline-horizontal"></span>
								</div>
								<div className="timeline">
									<div className="timeline-content">
										<h4 className="title">
											Sri Lanka Institute of Advanced Technologycal Education
										</h4>
										<h5>Badulla, Sri Lanka</h5>
									</div>
								</div>
							</div>
						</div>
						<div className="col-sm-4">
							<div className="single-horizontal-timeline">
								<div className="experience-time">
									<h2>2024 - 2027</h2>
									<h3>bachelor <span>of </span> arts (Genaral) External Degree</h3>
								</div>

								<div className="timeline-horizontal-border">
									<i className="fa fa-circle" aria-hidden="true"></i>
									<span className="single-timeline-horizontal spacial-horizontal-line
									"></span>
								</div>
								<div className="timeline">
									<div className="timeline-content">
										<h4 className="title">
											university Sri Jayewardenepura
										</h4>
										<h5>Colombo, Sri Lanka</h5>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

		</section>
		{/* education end */}

        {/* skills start */}
		<section id="skills" className="skills" ref={skillsRef}>
				<div className="skill-content">
					<div className="section-heading text-center">
						<h2>skills</h2>
					</div>
					<div className="container">
						<div className="row">
							<div className="col-md-6">
								<div className="single-skill-content">
									<div className="barWrapper">
										<span className="progressText">adobe photoshop</span>
										<div className="single-progress-txt">
											<div className="progress ">
												<div className="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="10" aria-valuemax="100" >
													  
												</div>
											</div>
											<h3>100%</h3>	
										</div>
									</div>
									<div className="barWrapper">
										<span className="progressText">digital marketing</span>
										<div className="single-progress-txt">
											<div className="progress ">
											   <div className="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="10" aria-valuemax="100" >
												    
											   </div>
											</div>
											<h3>95%</h3>	
										</div>
									</div>
									<div className="barWrapper">
										<span className="progressText">adobe illustrator</span>
										<div className="single-progress-txt">
											<div className="progress ">
											   <div className="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="10" aria-valuemax="100" >
												   
											   </div>
											</div>
											<h3>95%</h3>	
										</div>
									</div>
									<div className="barWrapper">
										<span className="progressText">adobe after effects</span>
										<div className="single-progress-txt">
											<div className="progress ">
											   <div className="progress-bar" role="progressbar" aria-valuenow="70" aria-valuemin="10" aria-valuemax="100" >
												    
											   </div>
											</div>
											<h3>70%</h3>	
										</div>
									</div>
								</div>
							</div>
							<div className="col-md-6">
								<div className="single-skill-content">
									<div className="barWrapper">
										<span className="progressText">sketch</span>
										<div className="single-progress-txt">
											<div className="progress ">
												<div className="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="10" aria-valuemax="100" >
													
												</div>
											</div>
											<h3>100%</h3>	
										</div>
									</div>
									<div className="barWrapper">
										<span className="progressText">html 5</span>
										<div className="single-progress-txt">
											<div className="progress ">
											   <div className="progress-bar" role="progressbar" aria-valuenow="70" aria-valuemin="10" aria-valuemax="100" >
												    
											   </div>
											</div>
											<h3>70%</h3>	
										</div>
									</div>
									<div className="barWrapper">
										<span className="progressText">communication</span>
										<div className="single-progress-txt">
											<div className="progress ">
											   <div className="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="10" aria-valuemax="100" >
												   
											   </div>
											</div>
											<h3>100%</h3>	
										</div>
									</div>
									<div className="barWrapper">
										<span className="progressText"> creativity</span>
										<div className="single-progress-txt">
											<div className="progress ">
											   <div className="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="10" aria-valuemax="100" >
												    
											   </div>
											</div>
											<h3>95%</h3>	
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>		
				</div>

		</section>
		{/* skills end */}

        {/* experience start  */}
		<section id="experience" className="experience">
			<div className="section-heading text-center">
				<h2>experience</h2>
			</div>
			<div className="container">
				<div className="experience-content">
						<div className="main-timeline">
							<ul>
								<li>
									<div className="single-timeline-box fix">
										<div className="row">
											<div className="col-md-5">
												<div className="experience-time text-right">
													<h2>2025 - Present</h2>
													<h3>intern digital marketer</h3>
												</div>{/* /.experience-time */}
											</div>{/* /.col */}
											<div className="col-md-offset-1 col-md-5">
												<div className="timeline">
													<div className="timeline-content">
														<h4 className="title">
															<span><i className="fa fa-circle" aria-hidden="true"></i></span>
															Server Club.lk(pvt)ltd
														</h4>
														<h5>Badulla, Sri Lanka</h5>
													</div>{/* /.timeline-content */}
												</div>{/* /.timeline */}
											</div>{/* /.col */}
										</div>
									</div>{/* /.single-timeline-box */}
								</li>

							</ul>
						</div>
					</div>
			</div>

		</section>
		{/* experience end  */}

        {  /* profiles start */}
		<section id="profiles" className="profiles">
			<div className="profiles-details">
				<div className="section-heading text-center">
					<h2>profiles</h2>
				</div>
				<div className="container">
					<div className="profiles-content">
						<div className="row">
							<div className="col-sm-3">
								<div className="single-profile">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-themeforest"></i></a>
										<div className="profile-icon-name">themeforest</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-themeforest"></i></a>
											<div className="profile-icon-name">themeforest</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-sm-3">
								<div className="single-profile">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-dribbble"></i></a>
										<div className="profile-icon-name">dribbble</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-dribbble"></i></a>
											<div className="profile-icon-name">dribbble</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-sm-3">
								<div className="single-profile">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-behance-logo"></i></a>
										<div className="profile-icon-name">behance</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-behance-logo"></i></a>
											<div className="profile-icon-name">behance</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-sm-3">
								<div className="single-profile profile-no-border">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-github-logo"></i></a>
										<div className="profile-icon-name">github</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-github-logo"></i></a>
											<div className="profile-icon-name">github</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="profile-border"></div>
						<div className="row">
							<div className="col-sm-3">
								<div className="single-profile">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-flickr-website-logo-silhouette"></i></a>
										<div className="profile-icon-name">flickR</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-flickr-website-logo-silhouette"></i></a>
											<div className="profile-icon-name">flickR</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-sm-3">
								<div className="single-profile">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-smug"></i></a>
										<div className="profile-icon-name">smungMung</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-smug"></i></a>
											<div className="profile-icon-name">smungMung</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-sm-3">
								<div className="single-profile">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-squarespace-logo"></i></a>
										<div className="profile-icon-name">squareSpace</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-squarespace-logo"></i></a>
											<div className="profile-icon-name">squareSpace</div>
										</div>
									</div>
								</div>
							</div>
							<div className="col-sm-3">
								<div className="single-profile profile-no-border">
									<div className="profile-txt">
										<a href="#a"><i className="flaticon-bitbucket-logotype-camera-lens-in-perspective"></i></a>
										<div className="profile-icon-name">bitBucket</div>
									</div>
									<div className="single-profile-overlay">
										<div className="profile-txt">
											<a href="#a"><i className="flaticon-bitbucket-logotype-camera-lens-in-perspective"></i></a>
											<div className="profile-icon-name">bitBucket</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

        </section>{/* /.profiles*/}
        {/* profiles end */}

        {/* portfolio start */}
		<section id="portfolio" className="portfolio">
			<div className="portfolio-details">
				<div className="section-heading text-center">
					<h2>portfolio</h2>
				</div>
				<div className="container">
					<div className="portfolio-content">
						<div className="isotope">
							<div className="row">

								<div className="col-sm-4">
									<div className="item">
										<img src={p1} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												ui/ux design
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
									<div className="item">
										<img src={p2} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												ui/ux design
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
                                    <div className="item">
										<img src={p6} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												graphic design
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
                                    <div className="item">
										<img src={p7} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												graphic design
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
								</div>{/*  /.col */}

								<div className="col-sm-4">
									<div className="item">
										<img src={p3}alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												ui/ux design
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
								</div>{/*  /.col */}

								<div className="col-sm-4">
									<div className="item">
										<img src={p8} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												graphic design
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
									<div className="item">
										<img src={p9} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												graphic deign
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
                                    <div className="item">
										<img src={p10} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												graphic deign
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
                                    <div className="item">
										<img src={p11} alt="portfolio"/>
										<div className="isotope-overlay">
											<a href="#a">
												graphic deign
											</a>
										</div>{/*  /.isotope-overlay */}
									</div>{/*  /.item */}
								</div>{/*  /.col */}
							</div>{/*  /.row */}
						</div>{/* /.isotope*/}
					</div>{/* /.gallery-content*/}
				</div>{/* /.container*/}
			</div>{/* /.portfolio-details*/}

		</section>{/* /.portfolio*/}
		{/* portfolio end */}

        {/* contact start */}
		<section id="contact" className="contact">
			<div className="section-heading text-center">
				<h2>contact me</h2>
			</div>
			<div className="container">
				<div className="contact-content">
					<div className="row">
						<div className="col-md-offset-1 col-md-5 col-sm-6">
							<div className="single-contact-box">
								<div className="contact-form">
									<form>
										<div className="row">
											<div className="col-sm-6 col-xs-12">
												<div className="form-group">
												  <input type="text" className="form-control" id="name" placeholder="Name*" name="name" />
												</div>{/* /.form-group*/}
											</div>{/* /.col*/}
											<div className="col-sm-6 col-xs-12">
												<div className="form-group">
													<input type="email" className="form-control" id="email" placeholder="Email*" name="email" />
												</div>{/* /.form-group*/}
											</div>{/* /.col*/}
										</div>{/* /.row*/}
										<div className="row">
											<div className="col-sm-12">
												<div className="form-group">
													<input type="text" className="form-control" id="subject" placeholder="Subject" name="subject" />
												</div>{/* /.form-group*/}
											</div>{/* /.col*/}
										</div>{/* /.row*/}
										<div className="row">
											<div className="col-sm-12">
												<div className="form-group">
													<textarea className="form-control" rows="8" id="comment" placeholder="Message" ></textarea>
												</div>{/* /.form-group*/}
											</div>{/* /.col*/}
										</div>{/* /.row*/}
										<div className="row">
											<div className="col-sm-12">
												<div className="single-contact-btn">
													<a className="contact-btn" href="#a" role="button">submit</a>
												</div>{/* /.single-single-contact-btn*/}
											</div>{/* /.col*/}
										</div>{/* /.row*/}
									</form>{/* /form*/}
								</div>{/* /.contact-form*/}
							</div>{/* /.single-contact-box*/}
						</div>{/* /.col*/}
						<div className="col-md-offset-1 col-md-5 col-sm-6">
							<div className="single-contact-box">
								<div className="contact-adress">
									<div className="contact-add-head">
										<h3>Malki Bhagya</h3>
										<p>uI/uX designer and digital marketer</p>
									</div>
									<div className="contact-add-info">
										<div className="single-contact-add-info">
											<h3>phone</h3>
											<p>+94713687021</p>
										</div>
										<div className="single-contact-add-info">
											<h3>email</h3>
											<p>malkibhagya112@gmail.com</p>
										</div>
										<div className="single-contact-add-info">
											<h3>Address</h3>
											<p>Badulla, Sri Lanka</p>
										</div>
									</div>
								</div>{/* /.contact-adress*/}
								<div className="hm-foot-icon">
									<ul>
										<li><a href="#a"><i className="fa fa-facebook"></i></a></li>{/* /li*/}
										<li><a href="#a"><i className="fa fa-dribbble"></i></a></li>{/* /li*/}
										<li><a href="#a"><i className="fa fa-twitter"></i></a></li>{/* /li*/}
										<li><a href="#a"><i className="fa fa-linkedin"></i></a></li>{/* /li*/}
										<li><a href="#a"><i className="fa fa-instagram"></i></a></li>{/* /li*/}
									</ul>{/* /ul*/}
								</div>{/* /.hm-foot-icon*/}
							</div>{/* /.single-contact-box*/}
						</div>{/* /.col*/}
					</div>{/* /.row*/}
				</div>{/* /.contact-content*/}
			</div>{/* /.container*/}

		</section>{/* /.contact*/}
		{/* contact end */}

    </div>
  )
}

export default Main
