"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

const topItems = [
  "Amazon EC2", "AWS Lambda", "Amazon S3", "Amazon RDS", "DynamoDB",
  "SageMaker", "Amazon Bedrock", "CloudFront", "AWS IAM", "Amazon Cognito",
  "Amazon EKS", "AWS Fargate", "AWS Amplify", "Amazon Aurora", "Amazon Kinesis",
];

const bottomItems = [
  "COMPUTE", "STORAGE", "DATABASE", "AI/ML", "SECURITY",
  "DEVOPS", "ANALYTICS", "NETWORKING", "SERVERLESS", "CONTAINERS",
];

function TopRow({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <div className="flex overflow-hidden w-full">
      <motion.div
        className="flex shrink-0 items-center"
        animate={{ x: dir === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {[...topItems, ...topItems].map((item, i) => (
          <span
            key={i}
            className="shrink-0 flex items-center gap-6 px-6 text-sm font-semibold tracking-wide whitespace-nowrap"
            style={{ color: "var(--marquee-text)" }}
          >
            <span className="opacity-30 text-xs">⊕</span>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function BottomRow({ dir = -1 }: { dir?: 1 | -1 }) {
  return (
    <div className="flex overflow-hidden w-full">
      <motion.div
        className="flex shrink-0 items-center gap-10"
        animate={{ x: dir === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {[...bottomItems, ...bottomItems].map((item, i) => (
          <span
            key={i}
            className="shrink-0 text-4xl md:text-5xl font-black tracking-tighter whitespace-nowrap leading-none py-2"
            style={{ color: "var(--marquee-text)", opacity: 0.9 }}
          >
            {item}
            <span className="mx-6 text-2xl align-middle" style={{ opacity: 0.3 }}>·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section
      ref={ref}
      className="w-full overflow-hidden py-5"
      style={{ backgroundColor: "var(--marquee-bg)" }}
    >
      <TopRow dir={1} />
      <div className="mt-1">
        <BottomRow dir={-1} />
      </div>
    </section>
  );
}
