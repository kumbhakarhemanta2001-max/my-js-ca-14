var qData = [
  { 
    q: "মে ২০২৬-এর Most Polluted Cities Report অনুযায়ী কোন সূচক ব্যবহার করা হয়?", 
    a: "AQI", 
    opts: ["GDP", "AQI", "HDI", "WPI"] 
  },

  { 
    q: "Santa Marta Climate Conference-এর মূল উদ্দেশ্য কী?", 
    a: "কার্বন নিঃসরণ কমানো", 
    opts: ["সামরিক সহযোগিতা বৃদ্ধি", "কার্বন নিঃসরণ কমানো", "কৃষি উন্নয়ন", "পর্যটন বৃদ্ধি"] 
  },

  { 
    q: "World Migration Report 2026 অনুযায়ী কোন দুটি migration corridor উল্লেখযোগ্য?", 
    a: "India–UAE ও India–US", 
    opts: ["India–China ও India–Japan", "India–Russia ও India–France", "India–UAE ও India–US", "India–Nepal ও India–Bhutan"] 
  },

  { 
    q: "India Semiconductor Mission-এর অধীনে কতটি নতুন প্রকল্প অনুমোদিত হয়েছে?", 
    a: "২টি", 
    opts: ["১টি", "২টি", "৩টি", "৫টি"] 
  },

  { 
    q: "নতুন Ship Repair Facility কোন রাজ্যে অনুমোদিত হয়েছে?", 
    a: "Gujarat", 
    opts: ["Maharashtra", "Kerala", "Gujarat", "Tamil Nadu"] 
  },

  { 
    q: "Cotton Productivity Mission-এর জন্য কত টাকা বরাদ্দ করা হয়েছে?", 
    a: "₹৫,৬৫৯ কোটি", 
    opts: ["₹৩,০০০ কোটি", "₹৪,২০০ কোটি", "₹৫,৬৫৯ কোটি", "₹৭,০০০ কোটি"] 
  },

  { 
    q: "ECLGS 5.0 স্কিমের মূল লক্ষ্য কী?", 
    a: "MSME খাতে ঋণপ্রবাহ বৃদ্ধি", 
    opts: ["শিক্ষা ঋণ বৃদ্ধি", "MSME খাতে ঋণপ্রবাহ বৃদ্ধি", "কৃষি ভর্তুকি প্রদান", "স্বাস্থ্য পরিষেবা উন্নয়ন"] 
  },

  { 
    q: "সুপ্রিম কোর্টে বিচারপতির নতুন প্রস্তাবিত সংখ্যা কত?", 
    a: "৩৭", 
    opts: ["৩৪", "৩৫", "৩৬", "৩৭"] 
  },

  { 
    q: "OBPPs-এর মাধ্যমে কোন স্থানের investment product-এ access বাড়ানোর প্রস্তাব দিয়েছে SEBI?", 
    a: "GIFT City", 
    opts: ["Mumbai", "Bengaluru", "GIFT City", "Chennai"] 
  },

  { 
    q: "Vodafone Idea Limited-এর Non-Executive Chairman হিসেবে কে নিযুক্ত হয়েছেন?", 
    a: "Kumar Mangalam Birla", 
    opts: ["Mukesh Ambani", "Sunil Mittal", "Kumar Mangalam Birla", "Gautam Adani"] 
  },

  { 
    q: "Most Polluted Cities Report 2026-এর প্রধান আলোচ্য বিষয় কী?", 
    a: "বায়ুদূষণ", 
    opts: ["জলদূষণ", "বায়ুদূষণ", "শব্দদূষণ", "মাটিদূষণ"] 
  },

  { 
    q: "Cotton Productivity Mission কোন ক্ষেত্রের সঙ্গে সম্পর্কিত?", 
    a: "Agriculture", 
    opts: ["Banking", "Agriculture", "Telecom", "Aviation"] 
  },

  { 
    q: "ECLGS 5.0 কোন সংকটের প্রেক্ষাপটে অনুমোদিত হয়েছে?", 
    a: "West Asia crisis", 
    opts: ["Europe crisis", "Indo-Pacific crisis", "West Asia crisis", "Oil crisis"] 
  },

  { 
    q: "India Semiconductor Mission-এর মূল লক্ষ্য কী?", 
    a: "Domestic chip manufacturing বৃদ্ধি", 
    opts: ["Tourism growth", "Domestic chip manufacturing বৃদ্ধি", "Space research", "Textile export"] 
  },

  { 
    q: "Santa Marta Climate Conference মূলত কোন বিষয়ে জোর দেয়?", 
    a: "Green energy ও climate policy", 
    opts: ["Sports diplomacy", "Green energy ও climate policy", "Defence technology", "Digital banking"] 
  }
];


var curQ = 0, userScore = 0, qTimer, secLeft = 15;


function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    loadQuestion();
}


function loadQuestion() {
    
    if (curQ >= qData.length) { 
        showResult(); 
        return; 
    }

   
    document.getElementById("next-btn-container").style.display = "none";
    
    
    secLeft = 15;
    document.getElementById("timer-box").innerHTML = secLeft;
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + "/" + qData.length;
    document.getElementById("main-q-text").innerHTML = qData[curQ].q;
    
   
    var optsHtml = "";
    qData[curQ].opts.forEach(opt => {
        optsHtml += `<button class="opt-btn" onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });
    document.getElementById("main-opt-container").innerHTML = optsHtml;
    
    startTimer();
}


function startTimer() {
    clearInterval(qTimer);
    qTimer = setInterval(() => {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if (secLeft <= 0) { 
            clearInterval(qTimer);
            checkAnswer(null, ""); 
        }
    }, 1000);
}


function checkAnswer(btn, selected) {
    clearInterval(qTimer); 
    var correct = qData[curQ].a.trim();
    var btns = document.getElementsByClassName("opt-btn");
    
   
    for (let b of btns) {
        b.disabled = true;
        if (b.innerText.trim() === correct) {
            b.classList.add("correct-ans");
        }
    }

   
    if (selected.trim() === correct) {
        userScore++;
        document.getElementById("score-val").innerText = userScore;
    } else if (btn) {
        btn.classList.add("wrong-ans");
    }

    
    document.getElementById("next-btn-container").style.display = "block";
    
    
    curQ++;
}


function showResult() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("next-btn-container").style.display = "none";
    document.getElementById("result-area").style.display = "block";
    
    var finalScore = userScore;
    var totalQ = qData.length;
    var feedback = "";
    var color = "";

    if (finalScore === totalQ) {
        feedback = "Outstanding! 🌟";
        color = "#388e3c";
    } else if (finalScore >= totalQ * 0.8) {
        feedback = "Very Good! 👏";
        color = "#0d47a1";
    } else if (finalScore >= totalQ * 0.5) {
        feedback = "Good! 👍";
        color = "#f57c00";
    } else {
        feedback = "Need More Practice! 📚";
        color = "#d32f2f";
    }

    document.getElementById("res-score").innerHTML = `
        <div style="color: ${color}; font-weight: bold; margin-bottom: 10px; font-size: 1.5rem;">${feedback}</div>
        <div style="font-size: 2.5rem;">${finalScore} / ${totalQ}</div>
    `;
}