
type CategoryFilterProps = {
  categories: readonly string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="category-list">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-button ${
            selectedCategory === category ? 'active' : ''
          }`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
