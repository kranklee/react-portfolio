import { motion } from "framer-motion";
import styled from "styled-components";
import { Github } from "../components/AllSvgs";
import { mediaQueries } from "../components/Themes";

const Box = styled(motion.li)`
  width: 16rem;
  min-height: 14rem;
  background-color: ${(p) => p.theme.text};
  color: ${(p) => p.theme.body};
  padding: 1.5rem 2rem;
  margin-right: 8rem;
  border-radius: 0 50px 0 50px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid ${(p) => p.theme.body};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${(p) => p.theme.body};
    color: ${(p) => p.theme.text};
    border: 1px solid ${(p) => p.theme.text};
  }

  ${mediaQueries(50)`width:16rem; margin-right:6rem;`}
  ${mediaQueries(40)`width:14rem; margin-right:4rem;`}
  ${mediaQueries(25)`width:12rem; margin-right:4rem; padding:1.5rem 1.5rem;`}
  ${mediaQueries(20)`width:10rem;`}
`;

const Title = styled.h2`
  font-size: calc(1em + 0.5vw);
`;

const SubTitle = styled.h3`
  font-size: calc(0.85em + 0.3vw);
  opacity: 0.9;
  margin-top: 0.25rem;
`;

const Period = styled.p`
  font-size: calc(0.7em + 0.2vw);
  font-style: italic;
  margin-top: 0.25rem;
  opacity: 0.8;
`;

const Description = styled.div`
  margin-top: 0.75rem;
  font-size: calc(0.8em + 0.2vw);
  font-family: "Karla", sans-serif;
  font-weight: 500;

  ul { list-style: disc; padding-left: 1.2rem; margin: 0.5rem 0 0; }
  p { margin: 0.25rem 0; }

  ${mediaQueries(25)`font-size:calc(0.7em + 0.2vw);`}
  ${mediaQueries(20)`font-size:calc(0.6em + 0.2vw);`}
`;

const Tags = styled.div`
  border-top: 2px solid ${(p) => p.theme.body};
  padding-top: 0.5rem;
  margin-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;

  ${Box}:hover & { border-top: 2px solid ${(p) => p.theme.text}; }
`;

const Tag = styled.span`
  margin-right: 0.75rem;
  font-size: calc(0.75em + 0.2vw);
  opacity: 0.9;
`;

const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LinkBtn = styled.a`
  background-color: ${(p) => p.theme.body};
  color: ${(p) => p.theme.text};
  text-decoration: none;
  padding: 0.5rem calc(1.4rem + 1.2vw);
  border-radius: 0 0 0 50px;
  font-size: calc(0.9em + 0.3vw);

  ${Box}:hover & {
    background-color: ${(p) => p.theme.text};
    color: ${(p) => p.theme.body};
  }
`;

const Git = styled.a`
  color: inherit;
  text-decoration: none;

  ${Box}:hover & {
    & > * { fill: ${(p) => p.theme.text}; }
  }
`;

const item = {
    hidden: { scale: 0 },
    show: { scale: 1, transition: { type: "spring", duration: 0.5 } },
};

/**
 * Universal Card
 * - Project data: { id, name, description (string), tags (string[]), demo, github }
 * - Work data: { id, company, role, location, period, description (string[]), github? }
 */
const Card = ({ data }) => {
    const isWork = !!data.company; // work vs project modunu ayır
    const title = isWork ? data.company : data.name;
    const sub = isWork ? `${data.role}${data.location ? " — " + data.location : ""}` : null;
    const period = isWork ? data.period : null;

    // description: work -> dizi; project -> string
    const desc = data?.description;
    const descIsArray = Array.isArray(desc);

    // tags güvenli
    const safeTags = Array.isArray(data?.tags) ? data.tags : [];

    const hasDemo = !!data?.demo;
    const hasGit = !!data?.github;

    return (
        <Box variants={item}>
            <div>
                <Title>{title}</Title>
                {sub && <SubTitle>{sub}</SubTitle>}
                {period && <Period>{period}</Period>}

                <Description>
                    {descIsArray ? (
                        <ul>
                            {desc.map((line, i) => <li key={i}>{line}</li>)}
                        </ul>
                    ) : desc ? (
                        <p>{desc}</p>
                    ) : null}
                </Description>

                {safeTags.length > 0 && (
                    <Tags>
                        {safeTags.map((t, i) => <Tag key={i}>#{t}</Tag>)}
                    </Tags>
                )}
            </div>

            {(hasDemo || hasGit) && (
                <Footer>
                    {hasDemo ? (
                        <LinkBtn href={data.demo} rel="noreferrer" target="_blank" aria-label="Open demo">
                            Visit
                        </LinkBtn>
                    ) : <span />}
                    {hasGit && (
                        <Git href={data.github} rel="noreferrer" target="_blank" aria-label="Open GitHub">
                            <Github width={30} height={30} />
                        </Git>
                    )}
                </Footer>
            )}
        </Box>
    );
};

export default Card;
