

    <main class="other">
        <section class="other_section">
            <div class="container py-5">
                <h1 class="text-center fw-semibold mb-4">
                    <span class="text-black">About</span>
                    <span class="text-primary">Us</span>
                </h1>
                <div class="row">
                    <div class="col">
                        <div class="bg-white shadow rounded p-3">
                            <div class="container"><br>
                                <p>Tradgo is a well-known name in the world of payment app serving over 1 Lakh users
                                    across the country. Over the years Tradgo has transformed to become one of the
                                    leading financial services and investment apps in India. From recharge &amp; bill
                                    payments to investment &amp; lending, Tradgo lets you do it all effortlessly. Tradgo
                                    has
                                    always been known for offering safe and seamless UPI payments, utility bill
                                    payments, mobile/DTH recharges, Pay Later solutions etc. With a robust
                                    infrastructure supporting multiple payment methods, Tradgo users can choose to pay
                                    via Wallet, UPI, Net Banking, Debit Cards and Credit Cards to spend across
                                    categories at their favourite offline or online merchant. On the lending front.</p>
                                <div id="accordionToggle">
                                    <div class="row">
                                        <div class="accordion accordion-flush" id="about_us_accordion">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <script>
        const aboutUsList = [
            {
                title: 'What Makes Tradgo Unique?',
                h2_id: 'accordion_h2_one',
                accordion_id: 'accordion_one',
                li: [
                    'A hassle-free online experience',
                    'Offers/deals available in the app to get rewarded every time you spend',
                    'Exclusive cashback codes',
                    'All of our financial services are secure and backed by ICICI Banks trust, so you can transact and invest worry-free on the Tradgo app'
                ]
            },
            {
                title: 'Recharge & Payments',
                h2_id: 'accordion_h2_two',
                accordion_id: 'accordion_two',
                li: [
                    'Find best-prepaid recharge plans & mobile recharge offers on JIO Recharge, Airtel Recharge, VI Recharge, and BSNL Recharge',
                    'Use the Tradgo app for FASTag recharge and travel worry-free',
                    'Avail exciting offers/rewards on Tata Play recharge, Airtel DTH recharge, Videocon D2H recharge, Dish TV recharge, and Sun direct recharge',
                    'Avail amazing cashback offers on electricity bill payment, water bill payment, gas bill payment, post-paid bill payment, and broadband bill payment.',
                    'Book LPG cylinder in minutes and enjoy exclusive offers/discounts.',
                    'Save your salary and pay rent with a credit card or Buy Now Pay Later on Tradgo to earn reward points'
                ]
            },
            {
                title: 'Key Features:',
                h2_id: 'accordion_h2_three',
                accordion_id: 'accordion_three',
                li: [
                    'Pay electricity bills online, do recharges, make insurance payments, buy amazing deals from top brands, and many more'
                ]
            },
        ];

        const aboutUsListContainer = document.getElementById('about_us_accordion');
        var i = 1;
        aboutUsList.forEach((aboutUsList) => {
            let aboutUsListHTML = `
                <div class="accordion-item">
                    <h2 class="accordion-header" id="h2_${i}">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion_${i}" aria-expanded="false" aria-controls="accordion_${i}">${aboutUsList.title}</button>
                    </h2>
                    <div id="accordion_${i}" class="accordion-collapse collapse" aria-labelledby="h2_${i}" data-bs-parent="#about_us_accordion" style="">
                        <div class="accordion-body">
            `;
            aboutUsList.li.forEach((li) => {
                aboutUsListHTML += `
                            <div class="d-flex align-items-start mb-3">
                                <i class="fa fa-circle mx-3 mt-2" style="font-size: 8px;"></i>
                                <div>${li}</div>
                            </div>
                        `;
            });
            aboutUsListHTML += `
                        </div>
                    </div>
                </div>
            `;

            aboutUsListContainer.innerHTML += aboutUsListHTML;
            i++;
        });
    </script>
