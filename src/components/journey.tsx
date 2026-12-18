"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { experience } from "@/lib/content";
const filters = ["All experience", "Research", "Consulting", "Teaching"];
export function Journey() {
  const [filter, setFilter] = useState("All experience");
  return (
    <div className="journey">
      <div className="journey-filters" aria-label="Filter experience">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={filter === item ? "selected" : ""}
          >
            {item}
          </button>
        ))}
      </div>
      <Accordion type="single" collapsible defaultValue="lincoln">
        {experience
          .filter(
            (item) => filter === "All experience" || item.category === filter,
          )
          .map((item) => (
            <AccordionItem
              value={item.id}
              key={item.id}
              className="journey-item"
            >
              <AccordionTrigger className="journey-trigger">
                <span className="journey-date">{item.period}</span>
                <span className="journey-heading">
                  <span className="journey-org">
                    {item.organization}
                    {item.id === "lincoln" && (
                      <span className="current-tag">CURRENT</span>
                    )}
                  </span>
                  <span className="journey-role">{item.role}</span>
                  <span className="journey-location">{item.location}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="journey-content">
                <p>{item.description}</p>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
      </Accordion>
    </div>
  );
}
