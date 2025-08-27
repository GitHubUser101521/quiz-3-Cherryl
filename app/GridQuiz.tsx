import { Row, Col } from 'antd' 

function GridQuiz () {
    const color = [
        'blue',
        'green',
        'yellow',
        'red'
    ]

    return (
        <div className="p-4 md:p-8 bg-gray-100 min-h-screen flex flex-col items-center">
            <Row gutter={[ 16, 16 ]} className="w-full max-w-5xl">
                {
                    color.map((c, i) => (
                        <Col xs={24} md={6}>
                            <div className={`bg-${c}-500 text-white text-center p-4 rounded-lg shadow-md`}>
                                Column { i + 1 }
                            </div>
                        </Col>
                    ))
                }
            </Row>
        </div>
    )
}

export default GridQuiz
