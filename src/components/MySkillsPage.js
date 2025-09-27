import { motion } from "framer-motion";
import styled, { ThemeProvider } from "styled-components";
import { lazy, Suspense } from "react";
import { lightTheme, mediaQueries } from "./Themes";

import { Design, Develope } from "./AllSvgs";
import Loading from "../subComponents/Loading";

// Lazy components
const SocialIcons = lazy(() => import("../subComponents/SocialIcons"));
const PowerButton = lazy(() => import("../subComponents/PowerButton"));
const LogoComponent = lazy(() => import("../subComponents/LogoComponent"));
const ParticlesComponent = lazy(() =>
    import("../subComponents/ParticlesComponent")
);
const BigTitle = lazy(() => import("../subComponents/BigTitle"));

const Box = styled(motion.div)`
  background-color: ${(p) => p.theme.body};
  width: 100%;
  min-height: 100vh;
  position: relative;

  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  align-items: flex-start;
  padding: 4rem 2rem 6rem;

  ${mediaQueries(50)`
    flex-direction: column;
    align-items: center;
    padding: 6rem 1.25rem 5rem;
  `};

  ${mediaQueries(30)`
    padding: 5rem 1rem 4rem;
  `};
`;

const Card = styled(motion.div)`
  border: 2px solid ${(p) => p.theme.text};
  color: ${(p) => p.theme.text};
  background-color: ${(p) => p.theme.body};
  padding: 1.5rem;
  width: clamp(320px, 32vw, 520px);
  max-height: 70vh;       /* scroll inside if content grows */
  overflow: auto;
  z-index: 3;
  line-height: 1.55;

  ${mediaQueries(60)`max-height: 65vh;`};
  ${mediaQueries(50)`width: 90vw; max-height: none; overflow: visible;`};

  font-family: "Ubuntu Mono", monospace;

  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  transition: background-color 0.2s ease, color 0.2s ease, border 0.2s ease;

  &:hover {
    color: ${(p) => p.theme.body};
    background-color: ${(p) => p.theme.text};
  }
`;

const Title = styled.h2`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  font-size: calc(0.95em + 0.9vw);

  ${mediaQueries(60)`font-size:calc(0.8em + 0.9vw);`};
  ${mediaQueries(50)`font-size:calc(1em + 2vw); margin-bottom:0.5rem;`};
  ${mediaQueries(30)`font-size:calc(1em + 1vw);`};
  ${mediaQueries(25)`
    font-size:calc(0.8em + 1vw);
    svg { width:30px; height:30px; }
  `};

  ${Card}:hover & {
    & > * { fill: ${(p) => p.theme.body}; }
  }
`;

const Section = styled.div`
  color: ${(p) => p.theme.text};
  font-size: calc(0.58em + 0.9vw);
  padding: 0.35rem 0;

  ${Card}:hover & { color: ${(p) => p.theme.body}; }

  ${mediaQueries(50)`font-size: calc(0.8em + 0.9vw);`};
  ${mediaQueries(30)`font-size:calc(0.7em + 0.9vw);`};
  ${mediaQueries(25)`font-size:calc(0.6em + 0.8vw);`};

  strong { margin-bottom: 0.5rem; text-transform: uppercase; display: inline-block; }
  ul, p { margin-left: 1.25rem; }
`;

const MySkillsPage = () => {
    return (
        <ThemeProvider theme={lightTheme}>
            <Suspense fallback={<Loading />}>
                <Box
                    key="skills"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: 1 } }}
                    exit={{ opacity: 0, transition: { duration: 0.5 } }}
                >
                    <LogoComponent theme="light" />
                    <PowerButton />
                    <SocialIcons theme="light" />
                    <ParticlesComponent theme="light" />

                    {/* Backend & Cloud */}
                    <Card>
                        <Title>
                            <Develope width={40} height={40} /> Backend & Cloud
                        </Title>

                        <Section>
                            Software Engineering Technology student (Ottawa, ON). I build
                            scalable APIs and services with <b>C# / .NET / ASP.NET Core</b>,
                            deploy to <b>Microsoft Azure</b>, and work with relational databases.
                        </Section>

                        <Section>
                            <strong>Skills</strong>
                            <ul>
                                <li>RESTful APIs, Web Services</li>
                                <li>SQL · MS SQL Server · MySQL</li>
                                <li>Debugging · Unit/Manual Testing</li>
                                <li>Agile/Scrum · DevOps fundamentals (CI/CD)</li>
                                <li>Python · Java · JavaScript</li>
                            </ul>
                        </Section>

                        <Section>
                            <strong>Tools</strong>
                            <ul>
                                <li>Visual Studio · VS Code · Git/GitHub</li>
                                <li>Azure Portal · Postman · Power BI · Office 365</li>
                            </ul>
                        </Section>
                    </Card>

                    {/* Frontend & UI */}
                    <Card>
                        <Title>
                            <Design width={40} height={40} /> Frontend & UI
                        </Title>

                        <Section>
                            I focus on clean, accessible UIs and a smooth developer experience.
                            React on the front, .NET APIs on the back—ship fast, iterate safely.
                        </Section>

                        <Section>
                            <strong>Stack</strong>
                            <p>React · React Router · JavaScript · Bootstrap · Tailwind · Styled-Components</p>
                        </Section>

                        <Section>
                            <strong>Recent Work</strong>
                            <ul>
                                <li>Final Summer 2025 — Clean architecture + DB integration</li>
                                <li>Lab 6 — JavaFX + multithreading + SecureRandom + MySQL</li>
                                <li>Bank Thread Sync — Java concurrency (deposit/withdraw)</li>
                            </ul>
                        </Section>
                    </Card>

                    <BigTitle text="Skills" top="88%" right="8%" />
                </Box>
            </Suspense>
        </ThemeProvider>
    );
};

export default MySkillsPage;
