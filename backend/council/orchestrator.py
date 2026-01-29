from .infrastructure import get_agent
from .streamer import stream_manager
import asyncio
import re

class CouncilOrchestrator:
    def __init__(self):
        pass

    async def chat_with_leader(self, user_message: str):
        """
        Lider ile konusur. Eger lider JSON delegation blogu uretirse,
        bunu parse eder ve 'Smart Delegation' baslatir.
        """
        leader = get_agent('oracle')
        response_text = await leader.chat(user_message)
        
        # JSON BLOGU TESPITI
        import json
        delegation_plan = None
        
        # Regex ile ```json ... ``` blogunu bul
        match = re.search(r'```json\s*(\{.*?\})\s*```', response_text, re.DOTALL)
        if match:
            try:
                delegation_plan = json.loads(match.group(1))
            except Exception as e:
                print(f"[ORCHESTRATOR] JSON Parse Hatasi: {e}")
                
        if delegation_plan:
            action = delegation_plan.get("action")
            agents = delegation_plan.get("target_agents", [])
            
            if action == "consult_council":
                brief = delegation_plan.get("project_brief", "No brief.")
                # Asenkron baslat, sonuclari lider'e geri besle
                asyncio.create_task(self.run_consultation_loop(brief, agents))
                
            elif action == "update_council":
                update_note = delegation_plan.get("update_note", "")
                asyncio.create_task(self.run_update_loop(update_note, agents))
            
        return {
            "response": response_text,
        }

    async def run_consultation_loop(self, brief: str, agents: list):
        """Ajanlara danisir ve cevaplarini toplayip Lider'e raporlar."""
        tasks = []
        for agent_id in agents:
            agent = get_agent(agent_id)
            if not agent: continue
            
            prompt = f"*** PROJECT BRIEF ***\n{brief}\n\nAlaninla ilgili analizini yap veya eksik varsa sor."
            tasks.append(agent.chat(prompt))
            
        if tasks:
            results = await asyncio.gather(*tasks)
            
            # CEVAPLARI BIRLESTIR
            consolidated_report = "--- KONSEY RAPORU BASLANGICI ---\n"
            for i, res in enumerate(results):
                agent_name = agents[i].capitalize()
                consolidated_report += f"[{agent_name}]:\n{res}\n\n"
            consolidated_report += "--- KONSEY RAPORU BITISI ---\nAnalysis tamamlandi. Simdi kullaniciya bilgi ver veya sorulari ilet."
            
            # LIDERE GERI BESLEME (Feedback Loop)
            # Liderin context'ine bu raporu ekliyoruz ama kullanici gormuyor (henuz).
            leader = get_agent('oracle')
            await leader.chat(f"SYSTEM MESSAGE: Konseyden raporlar geldi:\n{consolidated_report}")

    async def run_update_loop(self, update: str, agents: list):
        """Kullanicidan gelen yeni bilgiyi ajanlara iletir."""
        tasks = []
        for agent_id in agents:
            agent = get_agent(agent_id)
            if not agent: continue
            
            prompt = f"*** PROJECT UPDATE ***\nKullanici ek bilgi verdi:\n{update}\n\nBuna gore planini guncelle."
            tasks.append(agent.chat(prompt))
            
        if tasks:
            results = await asyncio.gather(*tasks)
            # Yine lider'e raporlayalim
            consolidated_report = "--- GUNCEL KONSEY RAPORU ---\n"
            for i, res in enumerate(results):
                agent_name = agents[i].capitalize()
                consolidated_report += f"[{agent_name}]:\n{res}\n\n"
            
            leader = get_agent('oracle')
            await leader.chat(f"SYSTEM MESSAGE: Guncelleme sonrasi raporlar:\n{consolidated_report}")

    # Eski trigger_visuals metodunu siliyoruz veya legacy olarak birakiyoruz
    async def trigger_visuals(self, text: str, agents: list):
        pass

    async def chat_with_agent(self, agent_id: str, user_message: str):
        """
        Belirli bir ajanla birebir konusma.
        """
        agent = get_agent(agent_id)
        response_text = await agent.chat(user_message)
        return {"response": response_text}

orchestrator = CouncilOrchestrator()
