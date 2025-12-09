export default function Input({ label, textarea, ...props}, ref) {
  const classes = "border-b-2 border-stone-300 rounded-sm p-1 w-full bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";
    return (
    <p className="flex flex-col gap-1 my-4">
      <label className="text-sm font-bold uppercase text-stone-500">
        {label}
      </label>
      {textarea ? (
        <textarea
          className={classes}
          ref={ref}
          {...props}
        />
      ) : (
        <input
          className={classes}
          ref={ref}
          {...props}
        />
      )}
    </p>
  );
}
