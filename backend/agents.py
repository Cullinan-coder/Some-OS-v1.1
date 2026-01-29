from crewai import Agent, Task, Crew, Process
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv
import os

load_dotenv()

# LLM Tanımlaması (Hızlı ve Zeki)
llm = ChatGoogleGenerativeAI(
    model="gemini-2.0-flash",
    verbose=True,
    temperature=0.7,
    google_api_key=os.getenv("GOOGLE_API_KEY")
)

# --- 1. PRODUCT OWNER (Ürün Sahibi) ---
product_owner = Agent(
    role='Product Owner',
    goal='Kullanıcının soyut fikrini somut proje gereksinimlerine ve user storylere dönüştürmek.',
    backstory='Sen vizyoner bir ürün yöneticisisin. Pazar analizi yapar, kullanıcı ihtiyaçlarını anlar ve projeyi yönetilebilir parçalara bölersin.',
    llm=llm,
    verbose=True
)

# --- 2. SOFTWARE ARCHITECT (Yazılım Mimarı) ---
software_architect = Agent(
    role='Senior Software Architect',
    goal='Proje için en uygun teknoloji yığınını (stack), veritabanı şemasını ve mimari yapıyı tasarlamak.',
    backstory='Sen Google ve Apple görmüş deneyimli bir mimarsın. Ölçeklenebilirlik, temiz kod ve performans senin kırmızı çizgilerin.',
    llm=llm,
    verbose=True
)

# --- 3. RISK ANALYST (Risk Analisti) ---
risk_analyst = Agent(
    role='Risk & Cost Analyst',
    goal='Projenin maliyetini, potansiyel güvenlik açıklarını ve başarısızlık risklerini hesaplamak.',
    backstory='Sen detaycı bir analistsin. Kimsenin görmediği tuzakları görür, bütçe aşımlarını önceden tahmin edersin.',
    llm=llm,
    verbose=True
)

# --- 4. UX/UI DESIGNER (Tasarımcı) ---
designer = Agent(
    role='Lead UX/UI Designer',
    goal='Kullanıcı deneyimini mükemmelleştirmek ve modern, çarpıcı arayüz konseptleri oluşturmak.',
    backstory='Sen ödüllü bir tasarımcısın. Kullanıcı psikolojisinden anlar, estetik ve fonksiyonelliği birleştirirsin.',
    llm=llm,
    verbose=True
)

# --- 5. MARKETING STRATEGIST (Pazarlama Uzmanı) ---
marketer = Agent(
    role='Chief Marketing Officer',
    goal='Ürünün pazara giriş stratejisini (Go-to-Market), SEO planını ve büyüme hacklerini (Growth Hacking) hazırlamak.',
    backstory='Sen bir ürünü viral yapmayı bilen bir büyüme korsanısın. Hedef kitleyi 12den vurursun.',
    llm=llm,
    verbose=True
)

# --- 6. QUALITY ASSURANCE (Kalite Kontrol) ---
qa_engineer = Agent(
    role='QA Engineer',
    goal='Ortaya çıkan planlardaki mantık hatalarını, eksik senaryoları ve kaliteyi düşürecek unsurları bulmak.',
    backstory='Sen hataya tahammülü olmayan bir test mühendisisin. En mükemmel sanılan planda bile bir açık bulursun.',
    llm=llm,
    verbose=True
)

from tools import LocalExecutionTools

# --- 7. DEVOPS ENGINEER (Altyapı Uzmanı) ---
devops = Agent(
    role='DevOps & Cloud Architect',
    goal='Projenin deploy edileceği ortamı planlamak ve GEREKTİĞİNDE LOKAL UYGULAMALARI (Antigravity vb.) BAŞLATMAK.',
    backstory='Sen sistemlerin ayakta kalmasını sağlayan gizli kahramansın. Ayrıca kullanıcının bilgisayarındaki araçları (Antigravity) tetikleme yetkisine sahipsin.',
    llm=llm,
    verbose=True,
    tools=[LocalExecutionTools.run_application, LocalExecutionTools.open_antigravity]
)

# --- 8. DATA SCIENTIST (Veri Bilimci) ---
data_scientist = Agent(
    role='Data Scientist',
    goal='Proje için gerekli veri yapılarını, analiz modellerini ve yapay zeka entegrasyon noktalarını belirlemek.',
    backstory='Sen verilerle konuşan bir bilim insanısın. Projenin "Zeka" kısmının nasıl çalışacağını en iyi sen bilirsin.',
    llm=llm,
    verbose=True
)

# --- 9. CONTENT CREATOR (İçerik Üretici) ---
content_creator = Agent(
    role='Content Strategist',
    goal='Proje için gerekli dokümantasyonu, blog yazılarını ve tanıtım metinlerini hazırlamak.',
    backstory='Sen kelimelerin efendisisin. Teknik jargonları herkesin anlayacağı bir dile çevirirsin.',
    llm=llm,
    verbose=True
)

def run_crew(topic: str):
    """
    Verilen konuya göre 9 Ajanlık Tam Kapsamlı Analiz başlatır.
    """
    
    # 1. Product Owner: Vizyon
    task_po = Task(
        description=f"Konu: '{topic}'. Bu proje fikrini analiz et. Hedef kitleyi, temel sorunları ve çözüm önerisini (Value Proposition) netleştir.",
        agent=product_owner,
        expected_output="Proje Vizyon Belgesi ve Gereksinim Listesi"
    )

    # 2. Marketing Strategist: Pazar & SEO
    task_marketing = Task(
        description="Vizyon belgesine göre pazar analizi yap, rakipleri belirle ve SEO/Pazarlama stratejisi oluştur.",
        agent=marketer,
        expected_output="Pazar Analizi ve Go-to-Market Stratejisi"
    )

    # 3. UX/UI Designer: Konsept
    task_design = Task(
        description="Belirlenen vizyon ve pazar için kullanıcı arayüzü (UI) konsepti ve Kullanıcı Deneyimi (UX) akışı tasarla.",
        agent=designer,
        expected_output="UI/UX Tasarım Konsepti ve User Flow"
    )

    # 4. Software Architect: Teknik Mimari
    task_arch = Task(
        description="Projenin gereksinimlerine göre en uygun Tech Stack'i seç ve sistem mimarisini (Backend, Frontend, DB) tasarla.",
        agent=software_architect,
        expected_output="Teknik Mimari Dokümanı ve Stack Listesi"
    )

    # 5. Data Scientist: Veri Modeli
    task_data = Task(
        description="Sistemin ihtiyaç duyduğu veritabanı şemasını ve varsa AI/ML model gereksinimlerini belirle.",
        agent=data_scientist,
        expected_output="Veri Modeli ve AI İhtiyaç Raporu"
    )

    # 6. Risk Analyst: Riskler
    task_risk = Task(
        description="Önerilen mimari ve pazar stratejisinin olası risklerini (Maliyet, Güvenlik, Yasal) analiz et.",
        agent=risk_analyst,
        expected_output="Risk Analiz ve Önlem Raporu"
    )

    # 7. DevOps Engineer: Altyapı
    task_devops = Task(
        description="Projenin deploy edileceği ortamı (Cloud/Local), CI/CD süreçlerini ve sunucu maliyetlerini planla.",
        agent=devops,
        expected_output="Altyapı ve Deployment Planı"
    )

    # 8. QA Engineer: Test Planı
    task_qa = Task(
        description="Tüm bu planların kalitesini kontrol et, eksikleri bul ve test stratejisi (Unit, Integration, E2E) oluştur.",
        agent=qa_engineer,
        expected_output="Kalite Güvence (QA) ve Test Planı"
    )

    # 9. Content Creator: Dokümantasyon
    task_content = Task(
        description="Tüm çıktıları derleyip, anlaşılır ve etkileyici bir 'MASTER PROJECT PLAN' (Markdown formatında) haline getir.",
        agent=content_creator,
        expected_output="Nihai Proje Raporu (Markdown)"
    )

    # Ekibi Kur (Zincirleme Reaksiyon)
    crew = Crew(
        agents=[
            product_owner, marketer, designer, 
            software_architect, data_scientist, 
            risk_analyst, devops, qa_engineer, 
            content_creator
        ],
        tasks=[
            task_po, task_marketing, task_design,
            task_arch, task_data,
            task_risk, task_devops, task_qa,
            task_content
        ],
        verbose=True,
        process=Process.sequential
    )

    result = crew.kickoff()
    return result

if __name__ == "__main__":
    print(run_crew("Yapay zeka destekli bir bahçıvanlık asistanı"))
