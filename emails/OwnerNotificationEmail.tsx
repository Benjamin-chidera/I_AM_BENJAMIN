import {
  Body,
  Button,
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

export interface OwnerNotificationEmailProps {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly receivedAt: string;
}

export const OwnerNotificationEmail = ({
  name = "Alex Rivera",
  email = "alex.rivera@example.com",
  message = "Hi Benjamin, we saw your work on LangGraph multi-agent workflows and CuraFlux's outbox architecture. Would love to connect about a Senior AI Engineer role on our team.",
  receivedAt = "Sat, 26 Dec 2026 13:45:00 GMT",
}: Partial<OwnerNotificationEmailProps>) => {
  const previewSnippet =
    message.length > 90 ? `${message.slice(0, 87)}...` : message;
  const replyHref = `mailto:${encodeURIComponent(
    email
  )}?subject=${encodeURIComponent("Re: Your message via discoverbenix.com")}`;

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
          fontWeight={500}
          fontStyle="normal"
        />
      </Head>
      <Preview>
        {name} ({email}): {previewSnippet}
      </Preview>
      <Body style={styles.body}>
        <Container style={styles.sheet}>
          {/* Header */}
          <Section style={styles.letterhead}>
            <Row>
              <Column style={styles.markCell}>
                <Img
                  src="https://discoverbenix.com/db.png"
                  alt="DB"
                  width={38}
                  height={38}
                  style={styles.mark}
                />
              </Column>
              <Column style={styles.headerTextCell}>
                <Heading as="h1" style={styles.heading}>
                  {`New message from ${name}`}
                </Heading>
                <Text style={styles.subheading}>
                  Sent through discoverbenix.com
                </Text>
              </Column>
            </Row>
          </Section>

          <Hr style={styles.heavyRule} />

          {/* Clean ruled sender metadata */}
          <Section style={styles.metaSection}>
            <Row>
              <Column style={styles.metaLabelCell}>
                <Text style={styles.metaLabel}>From</Text>
              </Column>
              <Column style={styles.metaValueCell}>
                <Text style={styles.metaValue}>{name}</Text>
              </Column>
            </Row>
            <Hr style={styles.hairline} />
            <Row>
              <Column style={styles.metaLabelCell}>
                <Text style={styles.metaLabel}>Email</Text>
              </Column>
              <Column style={styles.metaValueCell}>
                <Text style={styles.metaValue}>
                  <Link href={`mailto:${email}`} style={styles.emailLink}>
                    {email}
                  </Link>
                </Text>
              </Column>
            </Row>
            <Hr style={styles.hairline} />
            <Row>
              <Column style={styles.metaLabelCell}>
                <Text style={styles.metaLabel}>Received</Text>
              </Column>
              <Column style={styles.metaValueCell}>
                <Text style={styles.metaValueMuted}>{receivedAt}</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={styles.hairline} />

          {/* Message content */}
          <Section style={styles.messageSection}>
            <Text style={styles.messageText}>{message}</Text>
          </Section>

          {/* Direct reply action */}
          <Section style={styles.actionSection}>
            <Button href={replyHref} style={styles.replyButton}>
              {`Reply to ${name}`}
            </Button>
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
    padding: "40px 40px 36px",
  },
  letterhead: {
    paddingBottom: "22px",
  },
  markCell: {
    verticalAlign: "middle" as const,
    width: "52px",
  },
  mark: {
    backgroundColor: "#0c0c1d",
    borderRadius: "4px",
    color: "#ffffff",
    display: "block",
    height: "38px",
    width: "38px",
  },
  headerTextCell: {
    verticalAlign: "middle" as const,
  },
  heading: {
    color: "#0c0c1d",
    fontFamily:
      '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    fontSize: "19px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: "1.3",
    margin: "0",
  },
  subheading: {
    color: "#5d5f75",
    fontSize: "13px",
    lineHeight: "1.4",
    margin: "3px 0 0",
  },
  heavyRule: {
    border: "none",
    borderTop: "2px solid #0c0c1d",
    margin: "0",
  },
  metaSection: {
    paddingTop: "4px",
  },
  metaLabelCell: {
    padding: "11px 0",
    verticalAlign: "top" as const,
    width: "92px",
  },
  metaValueCell: {
    padding: "11px 0",
    verticalAlign: "top" as const,
  },
  metaLabel: {
    color: "#5d5f75",
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "0",
  },
  metaValue: {
    color: "#0c0c1d",
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: "1.5",
    margin: "0",
  },
  metaValueMuted: {
    color: "#3d3f54",
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "0",
  },
  emailLink: {
    color: "#5b3fd6",
    textDecoration: "underline",
    textUnderlineOffset: "3px",
  },
  hairline: {
    border: "none",
    borderTop: "1px solid #e5e6f0",
    margin: "0",
  },
  messageSection: {
    paddingTop: "28px",
    paddingBottom: "28px",
  },
  messageText: {
    color: "#1b1c2e",
    fontSize: "15px",
    lineHeight: "1.75",
    margin: "0",
    whiteSpace: "pre-wrap" as const,
  },
  actionSection: {
    paddingTop: "4px",
  },
  replyButton: {
    backgroundColor: "#0c0c1d",
    borderRadius: "4px",
    color: "#ffffff",
    fontFamily:
      '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    fontSize: "13px",
    fontWeight: 600,
    padding: "12px 22px",
    textDecoration: "none",
  },
};

OwnerNotificationEmail.PreviewProps = {
  name: "Alex Rivera",
  email: "alex.rivera@example.com",
  message:
    "Hi Benjamin, we saw your work on LangGraph multi-agent workflows and CuraFlux's outbox architecture. Would love to connect about a Senior AI Engineer role on our team.",
  receivedAt: "Sat, 26 Dec 2026 13:45:00 GMT",
} satisfies OwnerNotificationEmailProps;

export default OwnerNotificationEmail;
