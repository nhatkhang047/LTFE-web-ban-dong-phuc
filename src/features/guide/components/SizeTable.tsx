import { useState } from 'react';
import { clothingSizeChartList, ClothingSizeChart, MeasurementRow } from '@/mock';

interface SizeTableProps {
  initialType?: string;
  initialGender?: 'male' | 'female';
}

export default function SizeTable(props: SizeTableProps) {
  const initialType = props.initialType ? props.initialType : 'polo';
  const initialGender = props.initialGender ? props.initialGender : 'male';

  const [selectedClothingType, setSelectedClothingType] = useState<string>(initialType);
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>(initialGender);

  function handleSelectType(typeId: string) {
    setSelectedClothingType(typeId);
  }

  function handleSelectGender(gender: 'male' | 'female') {
    setSelectedGender(gender);
  }

  let currentChart: ClothingSizeChart = clothingSizeChartList[0];
  for (let index = 0; index < clothingSizeChartList.length; index++) {
    if (clothingSizeChartList[index].typeId === selectedClothingType) {
      currentChart = clothingSizeChartList[index];
      break;
    }
  }

  let measurementRows: MeasurementRow[] = currentChart.maleMeasurements;
  if (selectedGender === 'female') {
    measurementRows = currentChart.femaleMeasurements;
  }

  let maleTabClass = 'table-gender-tab';
  if (selectedGender === 'male') {
    maleTabClass = 'table-gender-tab active';
  }

  let femaleTabClass = 'table-gender-tab';
  if (selectedGender === 'female') {
    femaleTabClass = 'table-gender-tab active';
  }

  return (
    <div className="size-table-card">
      <div className="size-table-header">
        <div>
          <h3 className="size-table-title">Bảng thông số kích thước chi tiết</h3>
          <p className="size-table-subtitle">Thông số thực tế may đo thành phẩm (đơn vị: centimet)</p>
        </div>

        <div className="table-gender-switcher">
          <button
            type="button"
            className={maleTabClass}
            onClick={function () {
              handleSelectGender('male');
            }}
          >
            <i className="fa-solid fa-mars"></i>
            <span>Bảng Size Nam</span>
          </button>

          <button
            type="button"
            className={femaleTabClass}
            onClick={function () {
              handleSelectGender('female');
            }}
          >
            <i className="fa-solid fa-venus"></i>
            <span>Bảng Size Nữ</span>
          </button>
        </div>
      </div>

      <div className="clothing-type-pills">
        {clothingSizeChartList.map(function (chart) {
          let pillClass = 'type-pill-btn';
          if (chart.typeId === selectedClothingType) {
            pillClass = 'type-pill-btn active';
          }

          return (
            <button
              key={chart.typeId}
              type="button"
              className={pillClass}
              onClick={function () {
                handleSelectType(chart.typeId);
              }}
            >
              <span>{chart.typeName}</span>
            </button>
          );
        })}
      </div>

      <div className="table-responsive-container">
        <table className="measurements-table">
          <thead>
            <tr>
              <th>CỠ SIZE</th>
              <th>RỘNG NGỰC</th>
              <th>RỘNG VAI</th>
              <th>DÀI ÁO</th>
              <th>DÀI TAY</th>
            </tr>
          </thead>
          <tbody>
            {measurementRows.map(function (row, index) {
              return (
                <tr key={index}>
                  <td className="size-code-cell">
                    <strong>{row.size}</strong>
                  </td>
                  <td>{row.chestWidth} cm</td>
                  <td>{row.shoulderWidth} cm</td>
                  <td>{row.bodyLength} cm</td>
                  <td>{row.sleeveLength} cm</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="table-footer-note">
        <i className="fa-solid fa-circle-exclamation"></i>
        <span>
          <strong>Lưu ý:</strong> Độ dung sai thành phẩm cho phép theo tiêu chuẩn may công nghiệp là <strong>±1.0cm – ±1.5cm</strong>. Nếu thông số cơ thể bạn nằm giữa 2 size, xưởng may khuyên bạn nên chọn <strong>size lớn hơn</strong> để thoải mái khi vận động.
        </span>
      </div>
    </div>
  );
}

