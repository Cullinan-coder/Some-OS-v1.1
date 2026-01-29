from crewai import Crew, Process
from agents import SomeOSAgents
from tasks import SomeOSTasks
import asyncio
import os

class CrewManager:
    def __init__(self):
        self.agents = SomeOSAgents()
        self.tasks = SomeOSTasks()
        
        # Initialize Agents
        self.commander = self.agents.commander_agent()
        self.coder = self.agents.coder_agent()
        self.analyst = self.agents.analyst_agent()

    async def process_command(self, user_input: str):
        # 1. Commander analyzes request
        decompose_task = self.tasks.decompose_request(self.commander, user_input)
        
        # 2. Coder executes the plan (conditionally, for now linear)
        coding_task = self.tasks.code_task(self.coder, user_input)
        
        # 3. Analyst reviews
        review_task = self.tasks.review_task(self.analyst, "Pending Code Context") # In real flow, pass output of previous task

        # Create Crew
        crew = Crew(
            agents=[self.commander, self.coder, self.analyst],
            tasks=[decompose_task, coding_task, review_task],
            process=Process.sequential,
            memory=False, # Disable memory temporarily for stability
            verbose=True
        )

        try:
            # Execute
            print(f"Starting Crew execution for: {user_input}")
            # Note: CrewAI kickoff is synchronous and blocking. 
            # For a real "Event Loop" we need to run this in a separate thread executor.
            result = await asyncio.to_thread(crew.kickoff)
            print("Crew execution successful.")
            return result
        except Exception as e:
            print(f"CRITICAL CREW ERROR: {str(e)}")
            import traceback
            traceback.print_exc()
            return f"Error executing agents: {str(e)}"
