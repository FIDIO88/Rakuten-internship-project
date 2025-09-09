export const ColorReference = () => {
  const getTextColor = (shade: number) =>
    shade >= 700 ? "text-white" : "text-black";

  const paletteEntries = [
    {
      name: "red",
      items: [
        { shade: 50, cls: "bg-red-50" },
        { shade: 100, cls: "bg-red-100" },
        { shade: 200, cls: "bg-red-200" },
        { shade: 300, cls: "bg-red-300" },
        { shade: 400, cls: "bg-red-400" },
        { shade: 500, cls: "bg-red-500" },
        { shade: 600, cls: "bg-red-600" },
        { shade: 700, cls: "bg-red-700" },
        { shade: 800, cls: "bg-red-800" },
        { shade: 900, cls: "bg-red-900" },
        { shade: 950, cls: "bg-red-950" },
      ],
    },
    {
      name: "yellow",
      items: [
        { shade: 50, cls: "bg-yellow-50" },
        { shade: 100, cls: "bg-yellow-100" },
        { shade: 200, cls: "bg-yellow-200" },
        { shade: 300, cls: "bg-yellow-300" },
        { shade: 400, cls: "bg-yellow-400" },
        { shade: 500, cls: "bg-yellow-500" },
        { shade: 600, cls: "bg-yellow-600" },
        { shade: 700, cls: "bg-yellow-700" },
        { shade: 800, cls: "bg-yellow-800" },
        { shade: 900, cls: "bg-yellow-900" },
        { shade: 950, cls: "bg-yellow-950" },
      ],
    },
    {
      name: "green",
      items: [
        { shade: 50, cls: "bg-green-50" },
        { shade: 100, cls: "bg-green-100" },
        { shade: 200, cls: "bg-green-200" },
        { shade: 300, cls: "bg-green-300" },
        { shade: 400, cls: "bg-green-400" },
        { shade: 500, cls: "bg-green-500" },
        { shade: 600, cls: "bg-green-600" },
        { shade: 700, cls: "bg-green-700" },
        { shade: 800, cls: "bg-green-800" },
        { shade: 900, cls: "bg-green-900" },
        { shade: 950, cls: "bg-green-950" },
      ],
    },
    {
      name: "blue",
      items: [
        { shade: 50, cls: "bg-blue-50" },
        { shade: 100, cls: "bg-blue-100" },
        { shade: 200, cls: "bg-blue-200" },
        { shade: 300, cls: "bg-blue-300" },
        { shade: 400, cls: "bg-blue-400" },
        { shade: 500, cls: "bg-blue-500" },
        { shade: 600, cls: "bg-blue-600" },
        { shade: 700, cls: "bg-blue-700" },
        { shade: 800, cls: "bg-blue-800" },
        { shade: 900, cls: "bg-blue-900" },
        { shade: 950, cls: "bg-blue-950" },
      ],
    },
    {
      name: "gray",
      items: [
        { shade: 50, cls: "bg-gray-50" },
        { shade: 100, cls: "bg-gray-100" },
        { shade: 200, cls: "bg-gray-200" },
        { shade: 300, cls: "bg-gray-300" },
        { shade: 400, cls: "bg-gray-400" },
        { shade: 500, cls: "bg-gray-500" },
        { shade: 600, cls: "bg-gray-600" },
        { shade: 700, cls: "bg-gray-700" },
        { shade: 800, cls: "bg-gray-800" },
        { shade: 900, cls: "bg-gray-900" },
        { shade: 950, cls: "bg-gray-950" },
      ],
    },
  ] as const;

  return (
    <div className='h-full w-full'>
      {/* Base colors */}
      <div className='m-4 flex flex-row gap-4'>
        <div className='flex w-24 items-center justify-center'>base</div>
        <div className='flex h-20 w-20 items-center justify-center border border-white bg-white text-black'>
          white
        </div>
        <div className='flex h-20 w-20 items-center justify-center border border-white bg-gray-500 text-white'>
          gray-500
        </div>
        <div className='flex h-20 w-20 items-center justify-center border border-white bg-black text-white'>
          black
        </div>
        <div className='bg-rakuten-red flex h-20 w-20 items-center justify-center border border-white text-white'>
          rakuten-red
        </div>
      </div>

      {/* Semantic colors (grouped) */}
      {[
        {
          name: "success",
          items: [
            { label: "300", cls: "bg-success-300", text: "text-black" },
            { label: "", cls: "bg-success", text: "text-white" },
            { label: "700", cls: "bg-success-700", text: "text-white" },
          ],
        },
        {
          name: "warning",
          items: [
            { label: "300", cls: "bg-warning-300", text: "text-black" },
            { label: "", cls: "bg-warning", text: "text-black" },
            { label: "700", cls: "bg-warning-700", text: "text-white" },
          ],
        },
        {
          name: "danger",
          items: [
            { label: "300", cls: "bg-danger-300", text: "text-black" },
            { label: "", cls: "bg-danger", text: "text-white" },
            { label: "700", cls: "bg-danger-700", text: "text-white" },
          ],
        },
        {
          name: "info",
          items: [
            { label: "300", cls: "bg-info-300", text: "text-black" },
            { label: "", cls: "bg-info", text: "text-white" },
            { label: "700", cls: "bg-info-700", text: "text-white" },
          ],
        },
      ].map((group) => (
        <div key={group.name} className='m-4 flex flex-row items-center gap-4'>
          <div className='flex w-24 items-center justify-center'>
            {group.name}
          </div>
          {group.items.map((item, idx) => (
            <div
              key={`${group.name}-${idx}`}
              className={[
                item.cls,
                item.text,
                "flex h-16 w-24 items-center justify-center border border-white",
              ].join(" ")}
            >
              {item.label || group.name}
            </div>
          ))}
        </div>
      ))}

      {/* Scales (static classes to avoid purge) */}
      {paletteEntries.map((p) => (
        <div
          key={p.name}
          className='m-4 flex flex-row flex-wrap items-center gap-4'
        >
          <div className='flex w-24 items-center justify-center'>{p.name}</div>
          {p.items.map((item) => (
            <div
              key={`${p.name}-${item.shade}`}
              className={[
                item.cls,
                "flex h-12 w-12 items-center justify-center border border-white",
                getTextColor(item.shade),
              ].join(" ")}
            >
              {item.shade}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
