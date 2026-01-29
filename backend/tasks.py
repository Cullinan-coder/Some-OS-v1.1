from crewai import Task
from textwrap import dedent

class SomeOSTasks:
    def decompose_request(self, agent, request):
        return Task(
            description=dedent(f"""\
                Analyze the user's request: '{request}'
                
                Break it down into a step-by-step plan.
                If the request requires code, outline the files to be created.
                If it requires research, outline the questions to ask.
                
                Your final answer must be a clear, numbered list of actions to be taken by the team.
            """),
            expected_output="A detailed step-by-step plan for the Crew.",
            agent=agent
        )

    def code_task(self, agent, plan):
        return Task(
            description=dedent(f"""\
                You have received a plan. Your job is to execute the coding part of it.
                
                Plan:
                {plan}
                
                Write the necessary code. 
                For now, since you don't have file access yet, output the code blocks clearly in your response.
                Use Python for backend logic and React/Tailwind for frontend.
            """),
            expected_output="The complete source code for the requested feature.",
            agent=agent
        )

    def review_task(self, agent, code_context):
        return Task(
            description=dedent(f"""\
                Review the code produced by the engineer.
                
                Context:
                {code_context}
                
                Check for:
                1. Security vulnerabilities (especially shell injection).
                2. Syntax errors.
                3. Logic flaws.
                
                If everything is good, return 'APPROVED'.
                If there are issues, list them and return 'CHANGES_REQUESTED'.
            """),
            expected_output="A review report with Approved/Changes Requested status.",
            agent=agent
        )
