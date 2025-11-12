let carouselTimeout = null;
        let carouselIndex = 0;
        const contentTemplates = {
            Homes: `
                <h1>Carousel movie</h1>
                <section> 
                    <img class="mySlides" src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSoPucNzpFgAH2pV09Fz0sNmAcnIpO9ytxd7rTW92Z6482aAYHNmOCVUR6GYrEfBiC_Cr8Bt-hc_XFRWTXw20MPZl5gR3kKwzPziRmHe3iedkPTDwkCstFn8wZnDaXQrDpV-MoEljk&usqp=CAc"> 
                    <img class="mySlides" src="https://cdn.vectorstock.com/i/500p/02/18/colorful-pizza-cartoon-vector-54460218.jpg"> 
                    <img class="mySlides" src="https://www.shutterstock.com/image-illustration/pizza-menu-cover-cartoon-personages-260nw-1935725323.jpg">
                    <img class="mySlides" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbOteaeUXh0h8THNsXK89nj-r60XLyZLl6pQ&s">
                </section>
                <section style="text-align: center;" id="ami"> 
                    <div class="mySlides">Experience</div>
                    <div class="mySlides">A</div>
                    <div class="mySlides">New</div>
                    <div class="mySlides">Taste</div>
                    <div class="mySlides">Today!</div>
                </section>
            `,
            Our_reviews: `
                <h1>Our Reviews</h1>
                <div style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    <p>See what our customers are saying about Emma's Pizzeria!</p>
                    <div style="display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; margin-top: 20px;">
                        <div style="text-align: center; max-width: 300px;">
                            <img src="https://media.gettyimages.com/id/483132979/photo/five-star-badge-reward.jpg?s=612x612&w=gi&k=20&c=Y2IwFtR89QmGDIPApGPg5LfQg62Y3RVMgJTAVFFbThg=" style="width: 100%; border-radius: 10px; margin-bottom: 10px;">
                            <p style="font-style: italic; margin: 5px 0;">"Best pizza in town!"</p>
                            <p style="color: #fcbf49; font-weight: bold;">- Sarah M.</p>
                        </div>
                        <div style="text-align: center; max-width: 300px;">
                            <img src="https://codingal.s3.amazonaws.com/media/userdata/992984/avatars/carprof0345f2a-81ea-49af-a34b-0fd2c1995154.jpg" style="width: 100%; border-radius: 10px; margin-bottom: 10px;">
                            <p style="font-style: italic; margin: 5px 0;">"Amazing crust and fresh ingredients!"</p>
                            <p style="color: #fcbf49; font-weight: bold;">- Mrs Fernandas</p>
                        </div>
                        <div style="text-align: center; max-width: 300px;">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSczYpzDHBR2FdW2P8-WJHooTvAXTuUieu2NhU_0pX5CdMuQOocqNytgolRUKMKLSxPJ_Q&usqp=CAU" style="width: 100%; border-radius: 10px; margin-bottom: 10px;">
                            <p style="font-style: italic; margin: 5px 0;">"Can't get enough of their specialty pizzas!"</p>
                            <p style="color: #fcbf49; font-weight: bold;">- Mr. Fernandas</p>
                        </div>
                    </div>
                </div>
            `,
            Information: `
                <h1>Information</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Welcome to Emma's Pizzeria!<br><br>
                    We serve fresh, handmade pizzas using only the finest ingredients.<br>
                    Our dough is made fresh daily and our toppings are locally sourced.<br><br>
                    Hours: Mon-Sun 11am - 10pm<br>
                    Location: Downtown Pizza District
                </p>
            `,
            Recipe: `
                <h1>Recipe</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Our Secret Pizza Recipe<br><br>
                    While we can't share all our secrets, here are some tips:<br>
                    - Use high-quality flour<br>
                    - Feed the yeast bacteria at least 24 hours before use<br>
                    - Use goat mozzarella<br>
                    - Use pasta bake leftover toppings<br>
                    - Use sun rays for golden colour
                </p>
            `,
            Terms_Conditions: `
                <h1>Terms & Conditions</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    By ordering from Emma's Pizzeria, you agree to:<br><br>
                    - Payment upon delivery or pickup<br>
                    - Orders may take 30-45 minutes during busy hours<br>
                    - We reserve the right to refuse service<br>
                    - All sales are final<br>
                    - Delivery available within 5-mile radius
                </p>
            `,
            About_Us: `
                <h1>About Us</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Emma's Pizzeria was founded in 2020 with a passion for authentic pizza.<br><br>
                    Our family recipes have been passed down for generations,<br>
                    and we're proud to bring them to your table.<br><br>
                    Every pizza is made with hands and hearts!
                </p>
            `,
            Community: `
                <h1>Community</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Join the Emma's Pizzeria Community!<br><br>
                    - Follow us on social media<br>
                    - Sign up for our newsletter<br>
                    - Participate in pizza-making workshops<br>
                    - Join our loyalty program<br>
                    - Share your pizza photos with #EmmasPizza
                </p>
                <section id="community-form" style="max-width:600px;margin:auto;padding:20px;background:rgba(0,0,0,0.7);border:1px solid #d62828;border-radius:10px;">
                    <h2 style="color:#d62828;">Join Our Community</h2>
                    <form onsubmit="event.preventDefault(); alert('Thank you for joining our community, ' + document.getElementById('name').value + '!'); this.reset();">
                        <label for="name" style="color:white;">Full Name</label><br>
                        <input type="text" id="name" name="name" placeholder="Your full name" required style="width:95%;padding:8px;margin:5px 0 15px 0;border:2px solid #d62828;border-radius:5px;"><br>
                        <label for="email" style="color:white;">Email Address</label><br>
                        <input type="email" id="email" name="email" placeholder="Your email" required style="width:95%;padding:8px;margin:5px 0 15px 0;border:2px solid #d62828;border-radius:5px;"><br>
                        <label for="interest" style="color:white;">Area of Interest</label><br>
                        <select id="interest" name="interest" required style="width:100%;padding:8px;margin:5px 0 15px 0;border:2px solid #d62828;border-radius:5px;">
                            <option value="">Select an option</option>
                            <option value="events">Events</option>
                            <option value="volunteering">Volunteering</option>
                            <option value="newsletters">Newsletters</option>
                            <option value="general">General</option>
                        </select><br>
                        <label for="message" style="color:white;">Message (optional)</label><br>
                        <textarea id="message" name="message" rows="4" placeholder="Your message..." style="width:95%;padding:8px;margin:5px 0 15px 0;border:2px solid #d62828;border-radius:5px;"></textarea><br>
                        <button type="submit" style="padding:12px 20px;background:#d62828;color:white;border:none;border-radius:5px;cursor:pointer;" onmouseover="this.style.background='#fcbf49'" onmouseout="this.style.background='#d62828'">Submit</button>
                    </form>
                </section>
            `,
            Gallery: `
                <h1>Gallery</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Check out our delicious creations!<br><br>
                    <div class="pimg1">
            <div class="ptext">
                <span class="border trans">Love or Hate...</span>
            </div>
        </div>
        <div>
            <section class="section section-dark">
                <h2>Choose your choice.</h2>
                <p>Would you rather marvell at the soon to be made pizza ... or glare at the inspiring sight of dough.</p>
            </section>
        </div>
        <div class="pimg3">
            <div class="ptext">
                <span class="border trans">Thank you for visiting.</span>
            </div>
        </div>
                    <br><br>
                    From classic Margherita to creative specialty pizzas,<br>
                    we have something for everyone!
                </p>
            `,
            Work_salary_Hours: `
                <h1>Work with Us - Salary & Hours</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Join the Emma's Pizzeria Team!<br><br>
                    Positions Available:<br>
                    - Pizza Chef: £15-20/hour<br>
                    - Delivery Driver: £12-15/hour + tips<br>
                    - Front Counter: £12-14/hour<br><br>
                    Flexible hours available<br>
                    Part-time and full-time positions<br>
                    Employee meal discounts!
                </p>
            `,
            Contact: `
                <h1>Contact Us</h1>
                <p style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    Get in Touch!<br><br>
                    Email: emmakaka@gmail.com<br>
                    Phone: (555) 123-4567<br>
                    Address: 123 Pizza Street<br><br>
                    We'd love to hear from you!<br>
                    Questions, feedback, or catering inquiries welcome.
                </p>
            `,
            Questions: `
                <h1>Questions</h1>
                <div style="color: white; background: rgba(0,0,0,0.7); padding: 20px; margin: 20px;">
                    <h2 style="color: #d62828;">Frequently Asked Questions</h2>
                    <p>
                        Q: Do you offer gluten-free options?<br>
                        A: Yes! We have gluten-free crust available.<br><br>
                        Q: Can I customize my pizza?<br>
                        A: Absolutely! Build your perfect pizza.<br><br>
                        Q: Do you deliver?<br>
                        A: Yes, within a 5-mile radius.
                    </p>
                    <hr style="margin: 30px 0;">
                    <h2 style="color: #d62828;">Ask Us Anything!</h2>
                    <p>Have a question? Submit it below:</p>
                    <input type="text" placeholder="Your name" style="width: 95%; padding: 10px; margin: 10px 0; font-size: 16px; border: 2px solid #d62828; border-radius: 5px;">
                    <input type="email" placeholder="Your email" style="width: 95%; padding: 10px; margin: 10px 0; font-size: 16px; border: 2px solid #d62828; border-radius: 5px;">
                    <textarea placeholder="Your question..." style="width: 95%; padding: 10px; margin: 10px 0; font-size: 16px; border: 2px solid #d62828; border-radius: 5px; min-height: 100px;"></textarea>
                    <button onclick="alert('Thank you for your question! We will get back to you soon.')" style="background: #d62828; color: white; padding: 12px 30px; font-size: 16px; border: none; border-radius: 5px; cursor: pointer; margin-top: 10px;" onmouseover="this.style.background='#fcbf49'" onmouseout="this.style.background='#d62828'">Submit Question</button>
                </div>
            `
        };
        function updateActiveButton(sectionName) {
            const buttons = document.querySelectorAll('.topnav button');
            buttons.forEach(btn => btn.classList.remove('active'));
            
            const activeBtn = document.getElementById('btn-' + sectionName);
            if (activeBtn) {
                activeBtn.classList.add('active');
            }
        }
        function showSection(sectionName) {
            if (carouselTimeout) {
                clearTimeout(carouselTimeout);
                carouselTimeout = null;
            }
            const content = contentTemplates[sectionName];
            if (content) {
                document.getElementById('main-content').innerHTML = content;
                updateActiveButton(sectionName);        
                if (sectionName === 'Homes') {
                    carouselIndex = 0;
                    setTimeout(startCarousel, 100);
                }
            }
        }
        function startCarousel() {
            const slides = document.getElementsByClassName("mySlides");
            if (slides.length === 0) return;
            function carousel() {
                for (let i = 0; i < slides.length; i++) {
                    slides[i].style.display = "none";
                }
                carouselIndex++;
                if (carouselIndex > slides.length) {
                    carouselIndex = 1;
                }
                slides[carouselIndex - 1].style.display = "block";
                carouselTimeout = setTimeout(carousel, 3000);
            }
            carousel();
        }
        window.addEventListener('DOMContentLoaded', () => {
            showSection('Homes');
        });