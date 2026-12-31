# 按问题选学习路线

先选你手头的问题。每条路线都给出一个可检查的结果，点开各篇即可操作图示。

## 第一次接触磁编码器

[磁场与磁通](field-and-measurement.md) → [探头与测量](magnetic-measurement.md) → [磁钢与安装](encoder-magnet-and-mounting.md) → [从磁场到角度](angle-sensing.md) → [机械角与电角度](motor-angle.md)

用同一个旋转磁场解释探头的读数、芯片的角度和控制器的电角度。

## 屏蔽杯加上后主场太弱

[气隙与磁阻](magnetic-circuits.md) → [软磁材料的磁导率](soft-magnetic-parameters.md) → [磁滞回线](magnetization-and-hysteresis.md) → [金属软磁与叠片](soft-magnetic-materials.md) → [频率与损耗](loss-and-temperature.md)

画出回磁路径，比较胶缝、饱和和转速的影响。再到[双编码器实战](../lessons/dual-encoder.md)检查串扰。

## 换磁钢后，高温读数下降

[形状与退磁场](demagnetizing-field-and-shape.md) → [永磁体的工作点](permanent-magnet-parameters.md) → [永磁材料选型](permanent-magnets.md) → [温度与退磁](magnet-stability-and-demagnetization.md) → [反磁化与矫顽力](coercivity-mechanisms.md)

区分工作点变化和退磁，并列出冷却后要复测的项目。

## 低速正常，高速时有角差

[磁电阻与周期](magnetoresistance.md) → [从磁场到角度](angle-sensing.md) → [角度误差与谐波](angle-error-mechanisms.md) → [机械角与电角度](motor-angle.md) → [采样与延迟](encoder-output-and-dynamics.md)

先检查静态信号轨迹，再把固定延迟换算为机械角和电角度。

## 从微观理解磁性

[磁矩与材料分类](magnetic-origin-and-classes.md) → [磁畴与畴壁](magnetic-domains.md) → [易轴与磁致伸缩](anisotropy.md) → [磁滞回线](magnetization-and-hysteresis.md) → [反磁化与矫顽力](coercivity-mechanisms.md)

解释磁畴如何变化，以及撤去外场后为什么会有剩磁。

## 比较高频磁芯

[频率与损耗](loss-and-temperature.md) → [软磁材料的磁导率](soft-magnetic-parameters.md) → [金属软磁与叠片](soft-magnetic-materials.md) → [软磁铁氧体](soft-ferrites.md)

区分磁滞和涡流，判断哪些材料数据必须在目标频率下查。

## 按问题反查

| 你现在的问题 | 先读 | 再进入 |
| --- | --- | --- |
| 数据表的 Br、HcB、HcJ 看不懂 | [永磁参数与工作点](permanent-magnet-parameters.md) | [FAE 选型](../fae/selection.md) |
| 客户说“磁铁高温后退磁了” | [温度稳定性与退磁](magnet-stability-and-demagnetization.md) | [FAE 排障](../fae/troubleshooting.md) |
| 不知道选铁氧体还是 NdFeB | [永磁材料家族](permanent-magnets.md) | [FAE 选型](../fae/selection.md) |
| 电机软磁件发热 | [动态磁化、损耗与温度](loss-and-temperature.md) | [FAE 仿真](../fae/simulation.md) |
| 磁环装上去角度就不对 | [编码器磁体与安装](encoder-magnet-and-mounting.md) | [角度误差机理](angle-error-mechanisms.md) |
| 角度误差有规律的波动 | [角度误差机理](angle-error-mechanisms.md) | [FAE 误差预算](../fae/error-budget.md) |
| 电角度和编码器读数对不上 | [极对数、机械角与电角度](motor-angle.md) | [FAE 排障](../fae/troubleshooting.md) |
| 编码器高速时滞后 | [分辨率、采样、带宽与输出](encoder-output-and-dynamics.md) | [FAE 选型](../fae/selection.md) |
| 想查某个符号或单位 | [术语与符号](glossary.md) | 返回对应文章 |

## 学习顺序的两条原则

1. **先建立“量—曲线—工作点”的语言，再进入材料牌号。** 直接看牌号表容易把某一温度、某一几何下的典型值当成保证值。
2. **先分清材料和器件，再谈系统精度。** 教材能支撑机理和经典模型，不能支撑某型号的场窗口、INL 或校准收益；这些必须回到现行数据手册、仿真和实测。
