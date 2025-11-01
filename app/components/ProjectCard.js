export default function ProjectCard({ title, year, image, alt }) {
    return (
      <div className="group">
        <div className="mb-4">
          <h3 className="text-[#ffffff] text-xl font-medium mb-1">{title}</h3>
          <p className="text-[#bbbbbd] text-sm">{year}</p>
        </div>
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    )
  }