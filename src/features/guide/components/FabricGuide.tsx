import { useState } from 'react';
import { fabricItemList, FabricItem, FabricColor } from '@/mock';

export default function FabricGuide() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, FabricColor>>({});

  const categoryList = [
    { id: 'all', name: 'Tất cả chất liệu' },
    { id: 'Vải Sơ Mi', name: 'Vải Sơ Mi' },
    { id: 'Vải Áo Polo', name: 'Vải Áo Polo' },
    { id: 'Vải Áo Thun', name: 'Vải Áo Thun' },
  ];

  function handleSelectCategory(categoryId: string) {
    setSelectedCategory(categoryId);
  }

  function handleSelectColor(fabricId: string, color: FabricColor) {
    setSelectedColorMap(function (previousMap) {
      const newMap = { ...previousMap };
      newMap[fabricId] = color;
      return newMap;
    });
  }

  let filteredFabrics: FabricItem[] = fabricItemList;
  if (selectedCategory !== 'all') {
    filteredFabrics = fabricItemList.filter(function (item) {
      return item.category.indexOf(selectedCategory) !== -1;
    });
  }

  function renderRatingBars(score: number) {
    const bars = [1, 2, 3, 4, 5];
    return (
      <div className="rating-bars-row">
        {bars.map(function (barIndex) {
          let barClass = 'rating-bar-segment';
          if (barIndex <= score) {
            barClass = 'rating-bar-segment filled';
          }
          return <span key={barIndex} className={barClass}></span>;
        })}
        <span className="rating-score-text">{score}/5</span>
      </div>
    );
  }

  return (
    <div className="fabric-guide-section">
      <div className="fabric-guide-header">
        <div>
          <h3 className="fabric-guide-title">Bảng chất liệu vải & Bảng màu đồng phục</h3>
        </div>

        <div className="fabric-category-filter">
          {categoryList.map(function (cat) {
            let filterButtonClass = 'category-filter-btn';
            if (selectedCategory === cat.id) {
              filterButtonClass = 'category-filter-btn active';
            }

            return (
              <button
                key={cat.id}
                type="button"
                className={filterButtonClass}
                onClick={function () {
                  handleSelectCategory(cat.id);
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="fabric-cards-grid">
        {filteredFabrics.map(function (fabric) {
          const activeColor = selectedColorMap[fabric.id]
            ? selectedColorMap[fabric.id]
            : fabric.colors[0];

          return (
            <div key={fabric.id} className="fabric-card">
              <div className="fabric-card-top">
                <div className="fabric-title-wrap">
                  <span className="fabric-category-tag">{fabric.category}</span>
                  <h4 className="fabric-name">{fabric.name}</h4>
                  <p className="fabric-composition">{fabric.composition}</p>
                </div>

                <div
                  className="fabric-color-preview-circle"
                  style={{ backgroundColor: activeColor.hexCode }}
                  title={`${activeColor.name} (${activeColor.code})`}
                ></div>
              </div>

              <p className="fabric-description">{fabric.description}</p>

              <div className="fabric-features-list">
                {fabric.features.map(function (feature, index) {
                  return (
                    <span key={index} className="feature-pill">
                      <i className="fa-solid fa-check"></i>
                      {feature}
                    </span>
                  );
                })}
              </div>

              <div className="fabric-spec-ratings">
                <div className="spec-rating-item">
                  <span className="spec-label">Độ thoáng mát:</span>
                  {renderRatingBars(fabric.breathabilityScore)}
                </div>

                <div className="spec-rating-item">
                  <span className="spec-label">Độ co giãn:</span>
                  {renderRatingBars(fabric.stretchScore)}
                </div>

                <div className="spec-rating-item">
                  <span className="spec-label">Độ bền vải:</span>
                  {renderRatingBars(fabric.durabilityScore)}
                </div>

                <div className="spec-rating-item">
                  <span className="spec-label">Khả năng chống nhăn:</span>
                  {renderRatingBars(fabric.wrinkleResistScore)}
                </div>
              </div>

              <div className="fabric-swatches-section">
                <div className="swatches-label-row">
                  <span className="swatches-label">Bảng màu thực tế ({fabric.colors.length} màu):</span>
                  <span className="selected-color-name">
                    Đang chọn: <strong>{activeColor.name}</strong> ({activeColor.code})
                  </span>
                </div>

                <div className="swatches-palette">
                  {fabric.colors.map(function (color) {
                    let swatchClass = 'color-swatch-item';
                    if (color.code === activeColor.code) {
                      swatchClass = 'color-swatch-item active';
                    }

                    return (
                      <button
                        key={color.code}
                        type="button"
                        className={swatchClass}
                        style={{ backgroundColor: color.hexCode }}
                        onClick={function () {
                          handleSelectColor(fabric.id, color);
                        }}
                        title={`${color.name} - ${color.code}`}
                      >
                        <span className="swatch-check-mark"></span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

