import {
  Body,
  Column,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

export interface VisitorAutoReplyEmailProps {
  readonly name: string;
  readonly message: string;
}

const getFirstName = (fullName: string): string => {
  const trimmed = fullName.trim();
  const spaceIndex = trimmed.indexOf(" ");
  if (spaceIndex === -1) {
    return trimmed;
  }
  return trimmed.slice(0, spaceIndex);
};

export const VisitorAutoReplyEmail = ({
  name = "Alex Rivera",
  message = "Hi Benjamin, we saw your work on LangGraph multi-agent workflows and CuraFlux's outbox architecture. Would love to connect about a Senior AI Engineer role on our team.",
}: Partial<VisitorAutoReplyEmailProps>) => {
  const firstName = getFirstName(name);

  return (
    <Html lang="en">
      <Head>
        <Font
          fontFamily="Sora"
          fallbackFontFamily="Helvetica"
          webFont={{
            url: "https://fonts.gstatic.com/s/sora/v17/xMQOuFFYT72X5wkB_18qmnndmSeMmU-NKQJDA8i1P4w.woff2",
            format: "woff2",
          }}
          fontWeight={600}
          fontStyle="normal"
        />
        <Font
          fontFamily="DM Sans"
          fallbackFontFamily="Helvetica"
          webFont={{
            url: "https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K6z9mXg.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
        <Font
          fontFamily="DM Sans"
          fallbackFontFamily="Helvetica"
          webFont={{
            url: "https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K6z9mXg.woff2",
            format: "woff2",
          }}
          fontWeight={600}
          fontStyle="normal"
        />
      </Head>
      <Preview>
        Thanks for reaching out via discoverbenix.com. I will follow up within
        24–48 hours.
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.sheet}>
          {/* Editorial letterhead */}
          <Section style={styles.letterhead}>
            <Row>
              <Column style={styles.markCell}>
                <Img
                  src="https://discoverbenix.com/db.png"
                  alt="DB"
                  width={42}
                  height={42}
                  style={styles.mark}
                />
              </Column>
              <Column style={styles.identityCell}>
                <Text style={styles.senderName}>Benjamin Benjamin Chidera</Text>
                <Text style={styles.senderRole}>Software &amp; AI Engineer</Text>
              </Column>
              <Column style={styles.locationCell}>
                <Text style={styles.locationText}>Glasgow, UK</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={styles.heavyRule} />

          {/* Letter body */}
          <Section style={styles.letterBody}>
            <Heading as="h1" style={styles.greeting}>
              {`Hi ${firstName},`}
            </Heading>

            <Text style={styles.paragraph}>
              Thanks for writing through{" "}
              <Link href="https://discoverbenix.com" style={styles.inlineLink}>
                discoverbenix.com
              </Link>
              . I have your note and will reply personally within{" "}
              <strong style={styles.strong}>24–48 hours</strong> (UK time).
            </Text>

            <Text style={styles.paragraph}>
              If there is a role specification, technical brief, or repository
              you would like me to read beforehand, reply directly to this email
              and it will come straight to my inbox.
            </Text>

            {/* Open typographic correspondence quote */}
            <Section style={styles.quoteBlock}>
              <Text style={styles.quoteCaption}>What you sent</Text>
              <Text style={styles.quoteText}>{message}</Text>
            </Section>

            {/* Personal sign-off */}
            <Section style={styles.signOffBlock}>
              <Text style={styles.signOff}>Talk soon,</Text>
              <Text style={styles.signatureName}>
                Benjamin Benjamin Chidera
              </Text>
              <Text style={styles.signatureTitle}>
                Software &amp; AI Engineer
              </Text>
            </Section>
          </Section>

          <Hr style={styles.hairline} />

          {/* Quiet colophon */}
          <Section style={styles.colophon}>
            <Link href="https://discoverbenix.com" style={styles.footerLink}>
              discoverbenix.com
            </Link>
            <Link
              href="https://discoverbenix.com/experience"
              style={styles.footerLink}
            >
              Experience
            </Link>
            <Link
              href="https://discoverbenix.com/contributions"
              style={styles.footerLink}
            >
              Contributions
            </Link>
            <Link
              href="https://github.com/Benjamin-chidera"
              style={styles.footerLink}
            >
              GitHub
            </Link>
            <Link
              href="https://www.linkedin.com/in/benjamin-chidera"
              style={styles.footerLinkLast}
            >
              LinkedIn
            </Link>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

const styles = {
  body: {
    backgroundColor: "#f4f5f8",
    color: "#2a2b3d",
    fontFamily:
      '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    margin: "0",
    padding: "40px 16px",
  },
  sheet: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e6f0",
    borderRadius: "2px",
    margin: "0 auto",
    maxWidth: "560px",
    padding: "40px 40px 32px",
  },
  letterhead: {
    paddingBottom: "22px",
  },
  markCell: {
    verticalAlign: "middle" as const,
    width: "54px",
  },
  mark: {
    backgroundColor: "#0c0c1d",
    borderRadius: "4px",
    color: "#ffffff",
    display: "block",
    height: "42px",
    width: "42px",
  },
  identityCell: {
    verticalAlign: "middle" as const,
  },
  senderName: {
    color: "#0c0c1d",
    fontFamily:
      '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    fontSize: "15px",
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: "1.3",
    margin: "0",
  },
  senderRole: {
    color: "#5d5f75",
    fontSize: "13px",
    lineHeight: "1.4",
    margin: "2px 0 0",
  },
  locationCell: {
    textAlign: "right" as const,
    verticalAlign: "middle" as const,
  },
  locationText: {
    color: "#5d5f75",
    fontSize: "12px",
    lineHeight: "1.4",
    margin: "0",
  },
  heavyRule: {
    border: "none",
    borderTop: "2px solid #0c0c1d",
    margin: "0",
  },
  letterBody: {
    paddingTop: "32px",
    paddingBottom: "28px",
  },
  greeting: {
    color: "#0c0c1d",
    fontFamily:
      '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    fontSize: "21px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: "1.35",
    margin: "0 0 20px",
  },
  paragraph: {
    color: "#2a2b3d",
    fontSize: "15px",
    lineHeight: "1.72",
    margin: "0 0 18px",
  },
  strong: {
    color: "#0c0c1d",
    fontWeight: 600,
  },
  inlineLink: {
    color: "#5b3fd6",
    textDecoration: "underline",
    textUnderlineOffset: "3px",
  },
  quoteBlock: {
    borderBottom: "1px solid #e5e6f0",
    borderTop: "1px solid #e5e6f0",
    margin: "28px 0",
    padding: "20px 0",
  },
  quoteCaption: {
    color: "#5d5f75",
    fontSize: "12px",
    fontWeight: 500,
    margin: "0 0 10px",
  },
  quoteText: {
    color: "#43455c",
    fontSize: "14px",
    lineHeight: "1.7",
    margin: "0",
    whiteSpace: "pre-wrap" as const,
  },
  signOffBlock: {
    marginTop: "28px",
  },
  signOff: {
    color: "#2a2b3d",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 12px",
  },
  signatureName: {
    color: "#0c0c1d",
    fontFamily:
      '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    fontSize: "15px",
    fontWeight: 600,
    letterSpacing: "-0.01em",
    lineHeight: "1.35",
    margin: "0",
  },
  signatureTitle: {
    color: "#5d5f75",
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "2px 0 0",
  },
  hairline: {
    border: "none",
    borderTop: "1px solid #e5e6f0",
    margin: "0",
  },
  colophon: {
    paddingTop: "20px",
  },
  footerLink: {
    color: "#5d5f75",
    display: "inline-block",
    fontSize: "12px",
    marginRight: "18px",
    textDecoration: "none",
  },
  footerLinkLast: {
    color: "#5d5f75",
    display: "inline-block",
    fontSize: "12px",
    textDecoration: "none",
  },
};

VisitorAutoReplyEmail.PreviewProps = {
  name: "Alex Rivera",
  message:
    "Hi Benjamin, we saw your work on LangGraph multi-agent workflows and CuraFlux's outbox architecture. Would love to connect about a Senior AI Engineer role on our team.",
} satisfies VisitorAutoReplyEmailProps;

export default VisitorAutoReplyEmail;
