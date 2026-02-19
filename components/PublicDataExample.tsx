"use client";

/**
 * 공공데이터 API 호출 예시 컴포넌트
 * 실제 사용할 때는 이 컴포넌트를 참고하여 수정하세요
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PublicDataExample() {
  const [areaCode, setAreaCode] = useState("1"); // 서울
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFetchData = async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      // Next.js API Route를 통해 공공데이터 호출
      const response = await fetch(
        `/api/public-data/example?areaCode=${areaCode}&numOfRows=5&pageNo=1`
      );

      const result = await response.json();

      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error || "데이터를 가져오는 중 오류가 발생했습니다.");
      }
    } catch (err) {
      setError("API 호출 중 오류가 발생했습니다.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>공공데이터 API 호출 예시</CardTitle>
        <CardDescription>
          공공데이터포털 API를 호출하는 예시입니다. 실제 사용할 API에 맞게 수정하세요.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="areaCode">지역코드</Label>
          <Input
            id="areaCode"
            value={areaCode}
            onChange={(e) => setAreaCode(e.target.value)}
            placeholder="예: 1 (서울), 2 (인천), 3 (대전)..."
          />
          <p className="text-sm text-muted-foreground">
            지역코드: 1=서울, 2=인천, 3=대전, 4=대구, 5=광주, 6=부산, 7=울산, 8=세종, 31=경기,
            32=강원, 33=충북, 34=충남, 35=경북, 36=경남, 37=전북, 38=전남, 39=제주
          </p>
        </div>

        <Button onClick={handleFetchData} disabled={loading} className="w-full">
          {loading ? "데이터 불러오는 중..." : "공공데이터 조회"}
        </Button>

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md">
            <p className="text-sm text-destructive">{error}</p>
            <p className="text-xs text-muted-foreground mt-2">
              .env.local 파일에 DATA_GO_KR_API_KEY가 설정되어 있는지 확인하세요.
            </p>
          </div>
        )}

        {data && (
          <div className="space-y-2">
            <h3 className="font-semibold">조회 결과 ({data.length}개)</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {data.map((item: any, index: number) => (
                <Card key={index} className="p-3">
                  <h4 className="font-medium">{item.title || "제목 없음"}</h4>
                  <p className="text-sm text-muted-foreground">
                    {item.addr1 || "주소 정보 없음"}
                  </p>
                  {item.tel && (
                    <p className="text-xs text-muted-foreground">전화: {item.tel}</p>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
