import { Card } from "@ds/components";
import { MIN_INPUTS } from "@/lib/biological-age";
import { biologicalAgeModel } from "@/mocks/biological-age-model";

const listClass = "flex list-disc flex-col gap-1 pl-5";

/** Method and limits in plain words (biomarker-reference.md, What it can and cannot claim). */
export function Method() {
  return (
    <Card title="How this is calculated">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold">The method</h3>
          <p>
            Many blood markers change with age, on average. For each of the {biologicalAgeModel.inputs.length} markers, we find the age at
            which a typical person would have your result. Each marker votes for that age, and markers that follow age more closely get a
            bigger vote.
          </p>
          <p>
            This is the biomarker-only form of the Klemera-Doubal method, published in 2006. It needs at least {MIN_INPUTS} markers. The
            range is one standard error either side of the estimate, and it gets wider when markers are missing.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold">What it can tell you</h3>
          <ul className={listClass}>
            <li>The age group your biomarkers look most like</li>
            <li>Which markers pulled the estimate up or down</li>
            <li>How the estimate changes between results</li>
          </ul>
          <h3 className="pt-2 font-semibold">What it can&apos;t tell you</h3>
          <ul className={listClass}>
            <li>Your health now or in the future, or how long you will live</li>
            <li>That a marker causes ageing</li>
            <li>What to change or treat. For that, talk to a clinician</li>
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold">What to keep in mind</h3>
          <p>
            The method is based on how markers change with age across a population, so it still reflects ageing on average. It doesn&apos;t
            use your own age. Optimal never asks for your age or date of birth.
          </p>
          <p>
            <strong className="font-semibold">The values behind this estimate are illustrative.</strong> They were made up for this demo and
            don&apos;t come from a real population. A real range would probably be wider.
          </p>
        </div>
      </div>
    </Card>
  );
}
