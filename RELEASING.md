# 릴리스 절차

1. `CHANGELOG.md`의 `[Unreleased]` 항목을 새 버전 섹션으로 옮기고 날짜를 적습니다.
2. `VERSION` 파일의 버전을 올립니다 (SemVer: 호환 깨짐 → MAJOR, 기능 추가 → MINOR, 버그 수정 → PATCH).
3. 변경을 `main`에 병합합니다.
4. `main`에서 릴리스 브랜치와 태그를 만듭니다:

   ```bash
   git checkout main && git pull
   git checkout -b release/X.Y
   git tag -a vX.Y.Z -m "Release vX.Y.Z"
   git push origin release/X.Y vX.Y.Z
   ```

5. GitHub에서 태그로 Release를 만들고 CHANGELOG 해당 섹션을 본문에 붙입니다.
6. 이후 핫픽스는 `release/X.Y` 브랜치에 커밋하고 PATCH 버전 태그를 붙인 뒤 `main`에도 반영합니다.
