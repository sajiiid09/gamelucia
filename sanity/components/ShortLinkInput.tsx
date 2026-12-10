"use client";

import { Box, Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { useToast } from "@sanity/ui/toast";
import { useCallback } from "react";
import { getPublishedId, set, type StringInputProps, useEditState, useFormValue } from "sanity";
import { generateShortId, isShortId, shortUrls } from "../../lib/short-links";

/**
 * Shows an article's short links with copy buttons. The id is generated on
 * creation and locks once the article has been published, so shared links
 * never change.
 */
export function ShortLinkInput(props: StringInputProps) {
  const { value, onChange, readOnly } = props;
  const toast = useToast();
  const docId = useFormValue(["_id"]) as string | undefined;
  const { published } = useEditState(getPublishedId(docId ?? ""), "article");
  const locked = Boolean(readOnly) || Boolean(published?.shortId && published.shortId === value);

  const generate = useCallback(() => onChange(set(generateShortId())), [onChange]);

  const copy = useCallback(
    async (url: string) => {
      try {
        await navigator.clipboard.writeText(url);
        toast.push({ status: "success", title: "Copied", description: url });
      } catch {
        toast.push({ status: "error", title: "Couldn’t copy", description: url });
      }
    },
    [toast],
  );

  if (!value) {
    return (
      <Card padding={3} radius={2} tone="caution" border>
        <Flex align="center" gap={3}>
          <Box flex={1}>
            <Text size={1}>No short link yet.</Text>
          </Box>
          <Button text="Generate" mode="ghost" onClick={generate} disabled={readOnly} />
        </Flex>
      </Card>
    );
  }

  return (
    <Stack gap={2}>
      {isShortId(value) ? (
        shortUrls(value).map((l) => (
          <Card key={l.key} padding={2} radius={2} border>
            <Flex align="center" gap={3}>
              <Box style={{ width: 90 }}>
                <Text size={1} weight="semibold">
                  {l.label}
                </Text>
              </Box>
              <Box flex={1}>
                <Text size={1} textOverflow="ellipsis">
                  <code>{l.url}</code>
                </Text>
              </Box>
              <Button text="Copy" mode="ghost" fontSize={1} padding={2} onClick={() => copy(l.url)} />
            </Flex>
          </Card>
        ))
      ) : (
        <Card padding={3} radius={2} tone="critical" border>
          <Text size={1}>Invalid id “{value}”.</Text>
        </Card>
      )}
      <Text size={0} muted>
        {locked
          ? "Locked: this link has been published. Changing it would break shared posts."
          : "Not published yet. You can regenerate the id until the first publish."}
      </Text>
      {!locked ? (
        <Box>
          <Button text="Regenerate" mode="bleed" tone="caution" fontSize={1} onClick={generate} />
        </Box>
      ) : null}
    </Stack>
  );
}
