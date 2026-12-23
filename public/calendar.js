
const EXAM_EVENTS = [
    {
        date: "2027-02-28",
        label: "YÖKDİL/1",
        title: "YÖKDİL 1. Oturum",
        type: "yokdil",
        desc: "Yükseköğretim Kurumları Yabancı Dil Sınavı",
        results: "2027-03-26",
        applyWindow: "12.01.2027 - 20.01.2027"
    },
    {
        date: "2027-03-28",
        label: "YDS/1",
        title: "YDS 1. Oturum",
        type: "yds",
        desc: "Yabancı Dil Bilgisi Seviye Tespit Sınavı",
        results: "2027-04-21",
        applyWindow: "03.02.2027 - 11.02.2027"
    },
    {
        date: "2027-06-20",
        label: "YDT",
        title: "YKS YDT",
        type: "ydt",
        desc: "Yükseköğretim Kurumları Sınavı - Yabancı Dil Testi",
        results: "2027-07-21",
        applyWindow: "04.02.2027 - 02.03.2027"
    },
    {
        date: "2027-07-25",
        label: "YÖKDİL/2",
        title: "YÖKDİL 2. Oturum",
        type: "yokdil",
        desc: "Yükseköğretim Kurumları Yabancı Dil Sınavı",
        results: "2027-08-13",
        applyWindow: "08.06.2027 - 16.06.2027"
    },
    {
        date: "2027-11-21",
        label: "YDS/2",
        title: "YDS 2. Oturum",
        type: "yds",
        desc: "Yabancı Dil Bilgisi Seviye Tespit Sınavı",
        results: "2027-12-10",
        applyWindow: "05.10.2027 - 13.10.2027"
    }
];


// ==========================================
// DATE HELPERS
// ==========================================

function parseLocalDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(dateString, options = {
    day: "numeric",
    month: "long",
    year: "numeric"
}) {
    return new Intl.DateTimeFormat("tr-TR", options)
        .format(parseLocalDate(dateString));
}


// ==========================================
// CALENDAR HTML
// ==========================================

const calendarHTML = `
<div class="max-w-6xl mx-auto px-4 py-12">

    <!-- Header -->
    <div class="text-center mb-16">

        <div class="inline-flex items-center gap-3 bg-red-800 text-white px-6 py-2 rounded-2xl shadow-xl mb-6">
            <i class="fas fa-calendar-alt"></i>
            <span class="font-bold tracking-widest text-xs uppercase">
                Sınav Takvimi 2027
            </span>
        </div>

        <h2 class="text-5xl font-black text-slate-900 mb-6"
            style="font-family:'Playfair Display',serif;">
            Geleceğini <span class="text-red-800">Planla</span>
        </h2>

        <p class="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            2027 yılı ÖSYM sınav tarihlerini, başvuru ve sonuç tarihlerini buradan takip edebilirsin.
        </p>

    </div>


    <div class="grid lg:grid-cols-12 gap-12">

        <!-- Calendar Grid -->
        <div class="lg:col-span-8 bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-red-900/5 border border-slate-50 relative overflow-hidden">

            <div class="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full blur-[100px] -z-10 opacity-30"></div>

            <div class="flex items-center justify-between mb-10">

                <h3 id="currentMonthYear"
                    class="text-3xl font-black text-slate-900"
                    style="font-family:'Playfair Display',serif;">
                    Ocak 2027
                </h3>

                <div class="flex gap-2">

                    <button onclick="changeMonth(-1)"
                        class="w-10 h-10 rounded-xl bg-slate-50 hover:bg-red-800 hover:text-white transition-all flex items-center justify-center border border-slate-100 shadow-sm">
                        <i class="fas fa-chevron-left text-xs"></i>
                    </button>

                    <button onclick="changeMonth(1)"
                        class="w-10 h-10 rounded-xl bg-slate-50 hover:bg-red-800 hover:text-white transition-all flex items-center justify-center border border-slate-100 shadow-sm">
                        <i class="fas fa-chevron-right text-xs"></i>
                    </button>

                </div>
            </div>


            <!-- Week Days -->
            <div class="grid grid-cols-7 gap-2 mb-4">

                ${["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map(day => `
                    <div class="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center py-2">
                        ${day}
                    </div>
                `).join("")}

            </div>


            <!-- Calendar Days -->
            <div id="calendarGrid"
                class="grid grid-cols-7 gap-2 md:gap-4 relative min-h-[400px]">
            </div>

        </div>


        <!-- Event Details -->
        <div class="lg:col-span-4 space-y-6">

            <div id="calendarSidebar"
                class="bg-slate-900 rounded-[2.5rem] p-8 text-white h-full shadow-2xl shadow-slate-900/40 sticky top-12">

                <div class="mb-8">

                    <p class="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] mb-4">
                        Seçili Tarih Detayı
                    </p>

                    <div id="eventDetailContent">

                        <div class="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-40">

                            <i class="fas fa-bullseye text-4xl"></i>

                            <p class="text-sm font-medium">
                                Bölümü görüntülemek için takvimden bir sınav seçin.
                            </p>

                        </div>

                    </div>

                </div>


                <!-- Upcoming Exams -->
                <div class="pt-8 border-t border-white/10">

                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">
                        Yaklaşan Sınavlar
                    </p>

                    <div class="space-y-4" id="upcomingExamsList">
                    </div>

                </div>

            </div>

        </div>

    </div>

</div>


<style>

    .calendar-day {
        aspect-ratio: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 1.5rem;
        font-weight: 700;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid transparent;
        position: relative;
    }

    .calendar-day:hover {
        background: #f8fafc;
        transform: translateY(-2px);
    }

    .calendar-day.today {
        background: #fff;
        border-color: #ef4444;
        color: #ef4444;
        box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.1);
    }

    .calendar-day.today::after {
        content: 'BUGÜN';
        position: absolute;
        bottom: 2px;
        font-size: 6px;
        font-weight: 900;
        letter-spacing: 0.1em;
    }

    .calendar-day.other-month {
        opacity: 0.15;
        pointer-events: none;
    }

    .calendar-day.has-exam {
        background: #991b1b;
        color: white;
        box-shadow: 0 10px 20px -5px rgba(153, 27, 27, 0.3);
    }

    .calendar-day.has-exam:hover {
        background: #000;
    }

    .calendar-day.selected {
        border: 2px solid #000;
        transform: scale(1.1);
        z-index: 10;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }

    .exam-dot {
        position: absolute;
        top: 6px;
        right: 6px;
        width: 6px;
        height: 6px;
        background: white;
        border-radius: 50%;
        box-shadow: 0 0 10px white;
    }

    @keyframes fadeInCalendar {
        from {
            opacity: 0;
            transform: translateY(10px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .calendar-animate {
        animation: fadeInCalendar 0.4s ease forwards;
    }

</style>
`;


// ==========================================
// CALENDAR STATE
// ==========================================

let currentCalDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
);


// ==========================================
// INITIALIZE CALENDAR
// ==========================================

function initCalendar() {

    const today = new Date();

    currentCalDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    renderCalendar();
    renderUpcoming();

}


// ==========================================
// CHANGE MONTH
// ==========================================

function changeMonth(dir) {

    currentCalDate.setMonth(
        currentCalDate.getMonth() + dir
    );

    renderCalendar();

}


// ==========================================
// RENDER CALENDAR
// ==========================================

function renderCalendar() {

    const month = currentCalDate.getMonth();
    const year = currentCalDate.getFullYear();

    const monthTitle = document.getElementById("currentMonthYear");
    const grid = document.getElementById("calendarGrid");

    if (!monthTitle || !grid) return;


    monthTitle.innerText = new Intl.DateTimeFormat("tr-TR", {
        month: "long",
        year: "numeric"
    }).format(currentCalDate);


    // Monday = 0
    const firstDay = new Date(year, month, 1).getDay();

    const startDayIdx = firstDay === 0
        ? 6
        : firstDay - 1;


    const daysInMonth = new Date(
        year,
        month + 1,
        0
    ).getDate();


    const prevDaysInMonth = new Date(
        year,
        month,
        0
    ).getDate();


    grid.innerHTML = "";


    // Previous month days
    for (let i = startDayIdx - 1; i >= 0; i--) {

        const day = prevDaysInMonth - i;

        grid.innerHTML += `
            <div class="calendar-day other-month">
                ${day}
            </div>
        `;

    }


    const todayStr = getLocalDateString();


    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {

        const dateStr =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;

        const exam = EXAM_EVENTS.find(
            event => event.date === dateStr
        );

        const isToday = dateStr === todayStr;


        const dayEl = document.createElement("div");

        dayEl.className = `
            calendar-day
            ${exam ? "has-exam" : ""}
            ${isToday ? "today" : ""}
            calendar-animate
        `;


        dayEl.style.animationDelay = `${i * 0.01}s`;


        dayEl.innerHTML = `
            ${i}

            ${exam ? '<div class="exam-dot"></div>' : ""}

            ${exam
                ? `<div class="absolute -bottom-1 text-[8px] font-black text-white/80">${exam.label}</div>`
                : ""
            }
        `;


        dayEl.onclick = () => {

            document.querySelectorAll(".calendar-day").forEach(day => {
                day.classList.remove("selected");
            });

            dayEl.classList.add("selected");

            showEventDetail(exam, dateStr);

        };


        grid.appendChild(dayEl);

    }


    // Next month days
    const totalSlots = 42;

    const remaining = totalSlots - (
        startDayIdx + daysInMonth
    );


    for (let i = 1; i <= remaining; i++) {

        grid.innerHTML += `
            <div class="calendar-day other-month">
                ${i}
            </div>
        `;

    }

}


// ==========================================
// SHOW EVENT DETAILS
// ==========================================

function showEventDetail(exam, dateStr) {

    const container = document.getElementById("eventDetailContent");

    if (!container) return;


    // No exam selected
    if (!exam) {

        container.innerHTML = `
            <div class="bg-white/5 rounded-2xl p-6 border border-white/5">

                <p class="text-sm text-slate-400 font-serif italic mb-2">
                    Tarih: ${formatDate(dateStr, {
                        dateStyle: "full"
                    })}
                </p>

                <p class="text-xs text-slate-500">
                    Bu tarihte planlı bir sınav bulunmuyor. Hazırlıklara devam!
                </p>

            </div>
        `;

        return;

    }


    // Exam selected
    container.innerHTML = `

        <div class="animate-in fade-in slide-in-from-right-4 duration-500">

            <div class="inline-flex px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-red-400 mb-6">
                ${exam.type.toUpperCase()} OTURUMU
            </div>


            <h4 class="text-3xl font-black mb-4 leading-tight">
                ${exam.title}
            </h4>


            <p class="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                ${exam.desc}
            </p>


            <div class="space-y-4">


                <!-- Exam Date -->
                <div class="bg-white/5 p-4 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">

                    <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">
                        Sınav Tarihi
                    </p>

                    <p class="text-lg font-bold">
                        ${formatDate(exam.date)}
                    </p>

                </div>


                <!-- Application Dates -->
                <div class="bg-white/5 p-4 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">

                    <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">
                        Başvuru Tarihleri
                    </p>

                    <p class="text-lg font-bold text-yellow-500">
                        ${exam.applyWindow}
                    </p>

                </div>


                <!-- Result Date -->
                <div class="bg-white/5 p-4 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">

                    <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">
                        Sonuç Açıklanma
                    </p>

                    <p class="text-lg font-bold text-green-400">
                        ${formatDate(exam.results)}
                    </p>

                </div>

            </div>


            <button
                onclick="switchTab('tacticguide')"
                class="w-full mt-8 py-4 bg-red-800 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-red-900/40 hover:bg-white hover:text-black transition-all">

                STRATEJİLERİ İNCELE

            </button>

        </div>

    `;

}


// ==========================================
// UPCOMING EXAMS
// ==========================================

function renderUpcoming() {

    const list = document.getElementById("upcomingExamsList");

    if (!list) return;


    const today = new Date();

    today.setHours(0, 0, 0, 0);


    const upcoming = EXAM_EVENTS
        .filter(event => parseLocalDate(event.date) >= today)
        .sort((a, b) =>
            parseLocalDate(a.date) - parseLocalDate(b.date)
        )
        .slice(0, 3);


    if (upcoming.length === 0) {

        list.innerHTML = `
            <p class="text-xs text-slate-500 italic">
                Planlı sınav kalmadı.
            </p>
        `;

        return;

    }


    list.innerHTML = upcoming.map(exam => {

        const dateObj = parseLocalDate(exam.date);

        const diffTime =
            dateObj.getTime() - today.getTime();

        const diffDays = Math.ceil(
            diffTime / (1000 * 60 * 60 * 24)
        );


        return `

            <div
                class="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/20 transition-all cursor-pointer group"

                onclick="
                    currentCalDate = new Date(
                        ${dateObj.getFullYear()},
                        ${dateObj.getMonth()},
                        1
                    );

                    renderCalendar();

                    const selectedExam = EXAM_EVENTS.find(
                        ev => ev.date === '${exam.date}'
                    );

                    showEventDetail(selectedExam, '${exam.date}');
                ">


                <div class="text-center min-w-[50px]">

                    <p class="text-[10px] font-black text-slate-500 uppercase">
                        ${new Intl.DateTimeFormat("tr-TR", {
                            month: "short"
                        }).format(dateObj)}
                    </p>

                    <p class="text-xl font-black text-white">
                        ${dateObj.getDate()}
                    </p>

                </div>


                <div class="flex-1">

                    <p class="text-sm font-bold text-slate-200">
                        ${exam.label}
                    </p>

                    <p class="text-[10px] font-medium text-red-400/80 uppercase tracking-tight">

                        ${diffDays === 0
                            ? "Bugün"
                            : `${diffDays} gün kaldı`
                        }

                    </p>

                </div>


                <i class="fas fa-chevron-right text-[10px] text-slate-700 group-hover:text-red-800 group-hover:translate-x-1 transition-all"></i>

            </div>

        `;

    }).join("");

}


// ==========================================
// GLOBAL EXPORTS
// ==========================================

window.initCalendar = initCalendar;
window.changeMonth = changeMonth;
window.calendarHTML = calendarHTML;
window.EXAM_EVENTS = EXAM_EVENTS;

