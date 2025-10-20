type ChooseUsProps = {
  title: string;
  description: string;
};

function ChooseUs({ title, description }: ChooseUsProps) {
  return (
    <div className="flex cursor-pointer flex-col items-center justify-between rounded-2xl border border-gray-700 bg-[#181c248d] p-10 transition-all hover:-translate-y-2 hover:border-[#fb9e3a] hover:bg-[#181c24]">
      <h3 className="text-primary font-unbounded text-3xl font-bold">
        {title}
      </h3>
      <p className="mt-2 text-center text-sm tracking-wide">{description}</p>
    </div>
  );
}

export default ChooseUs;
