"use client";

import { Textarea } from "@/components/ui/textarea";
import { useCallback, useState } from "react";
import * as jsondiffpatch from "jsondiffpatch";
import "jsondiffpatch/formatters/styles/html.css";
import * as htmlFormatter from "jsondiffpatch/formatters/html";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FootyScoresMatch } from "@/services/olympics/types/footy-score-match.type";
import DomPurify from "dompurify";
import { toast } from "sonner";

interface EndpointsLiveCompareProps {
  match: FootyScoresMatch;
}

export const EndpointsLiveCompare = ({ match }: EndpointsLiveCompareProps) => {
  const [json, setJson] = useState<string>("");
  const [html, setHtml] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);
  const [isMatch, setIsMatch] = useState<boolean>(false);
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJson(event.target.value);
  };
  const handleEvaluateJson = useCallback(
    (nextOpen: boolean) => {
      if (!nextOpen) {
        setOpen(false);
        return;
      }
      try {
        const parsed = JSON.parse(json);
        const parsedMatch = { ...match, _id: undefined };
        const delta = jsondiffpatch.diff(parsed, parsedMatch);
        if (!delta) {
          setIsMatch(true);
          setHtml("");
        } else {
          setIsMatch(false);
          setHtml(htmlFormatter.format(delta, parsed) ?? "");
        }
        setOpen(true);
      } catch (error) {
        setHtml("");
        setOpen(false);
        toast.error("Invalid JSON");
      }
    },
    [json, match]
  );

  return (
    <div className="flex flex-col gap-2">
      <Textarea
        placeholder="Enter FootyScores JSON here for automated live comparison"
        value={json}
        onChange={handleChange}
        className="max-h-70"
      />
      <Dialog open={open} onOpenChange={handleEvaluateJson}>
        <DialogTrigger render={<Button variant="outline">Compare</Button>} />
        <DialogContent
          className={
            "max-w-5xl! w-[calc(100vw-50px)] max-h-[calc(100vh-100px)] overflow-y-auto"
          }
        >
          {isMatch && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              JSON matches perfectly — no differences found.
            </p>
          )}
          {html && (
            <div
              dangerouslySetInnerHTML={{ __html: DomPurify.sanitize(html) }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
