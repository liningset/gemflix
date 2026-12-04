import CTAButton from "@/components/CTAButton";

const Actions = () => {
  return (
    <div className="flex gap-4">
      <CTAButton className="px-6 bg-heading text-background-900 hover:bg-paragraph font-semibold">
        Play
      </CTAButton>
      <CTAButton className="px-6 bg-background-500-op hover:bg-background-500 font-semibold">
        More info
      </CTAButton>
    </div>
  );
};

export default Actions;
